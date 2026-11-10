/**
 * 仪表盘引擎：扫描、增量解析、内存/磁盘缓存、总览与逐会话明细聚合。
 *
 * 设计目标：
 * - 一次冷启动按 mtime+size 解析全部日志（本机 375 会话 / 约 2.5s），结果落
 *   data/cache.json；之后重启只重解析变化的日志（通常是正在进行的那个会话）。
 * - 每次请求轻量重扫投影缓存与日志目录（只 stat，不读大文件），保证标题/轮次/
 *   token 与最新一致。
 * - 总览与明细都是只读 JSON；不写 ~/.dsh。
 */

import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import {
  MAX_DAILY_DAYS,
  SCAN_CONCURRENCY,
  logSummaryOf,
  mapPool,
  parseLog,
  scanLogs,
  scanProjections,
  scanWorkspaces,
  sessionIdOf,
  sessionKey,
  TEXT_LIMIT_FULL,
} from './scan.js';
import { PRICING_SNAPSHOT_DATE, PRICING_SOURCE_URL, localDateKey, pricesForModel, roundCny } from './pricing.js';

const DAY_MS = 24 * 3600 * 1000;
const CACHE_VERSION = 2;
const DETAIL_CACHE_LIMIT = 12;
const RUNNING_WINDOW_MS = 30 * 60 * 1000;
const LOG_SCAN_THROTTLE_MS = 1500;
const PERSIST_THROTTLE_MS = 30 * 1000;

function int(v) {
  return Number.isFinite(v) ? Math.trunc(v) : 0;
}

function maxOf(...values) {
  let out = null;
  for (const value of values) {
    if (Number.isFinite(value) && (out === null || value > out)) out = value;
  }
  return out;
}

function basenameOf(p) {
  if (typeof p !== 'string' || !p) return '';
  const parts = p.split(/[\\/]+/).filter(Boolean);
  return parts.length > 0 ? parts[parts.length - 1] : '';
}

function emptyTokens() {
  return { uncachedInput: 0, cacheRead: 0, cacheWrite: 0, output: 0, total: 0 };
}

function addTokens(target, source) {
  target.uncachedInput += int(source?.uncachedInput);
  target.cacheRead += int(source?.cacheRead);
  target.cacheWrite += int(source?.cacheWrite);
  target.output += int(source?.output);
  target.total = target.uncachedInput + target.cacheRead + target.cacheWrite + target.output;
  return target;
}

function dayKeysEndingToday(days, now) {
  const today = localDateKey(now);
  const endMs = Date.parse(`${today}T00:00:00+08:00`);
  const out = [];
  for (let i = days - 1; i >= 0; i -= 1) {
    out.push(localDateKey(endMs - i * DAY_MS));
  }
  return out;
}

function emptyDay(date) {
  return { date, turns: 0, prompts: 0, sessions: 0, tokens: 0, costCny: 0, calls: 0, tools: 0 };
}

/**
 * 由日志摘要求出「每类 token 的加权有效单价」，用于给没有日志的会话估算成本。
 */
function computeBlendedPrice(summaries) {
  let inputTokens = 0;
  let cacheReadTokens = 0;
  let outputTokens = 0;
  let missCost = 0;
  let hitCost = 0;
  let outCost = 0;
  let totalCost = 0;
  let totalTokens = 0;

  for (const summary of summaries) {
    if (!summary) continue;
    const t = summary.tokens || emptyTokens();
    const parts = summary.costParts || null;
    inputTokens += int(t.uncachedInput) + int(t.cacheWrite);
    cacheReadTokens += int(t.cacheRead);
    outputTokens += int(t.output);
    totalTokens += int(t.total);
    totalCost += Number.isFinite(summary.costCny) ? summary.costCny : 0;
    if (parts) {
      missCost += Number.isFinite(parts.miss) ? parts.miss : 0;
      hitCost += Number.isFinite(parts.hit) ? parts.hit : 0;
      outCost += Number.isFinite(parts.out) ? parts.out : 0;
    }
  }

  return {
    miss: inputTokens > 0 && missCost > 0 ? missCost / inputTokens : null,
    hit: cacheReadTokens > 0 && hitCost > 0 ? hitCost / cacheReadTokens : null,
    out: outputTokens > 0 && outCost > 0 ? outCost / outputTokens : null,
    avg: totalTokens > 0 && totalCost > 0 ? totalCost / totalTokens : null,
    totalTokens,
    totalCost,
  };
}

/** 用混合单价（或该模型空闲价）估算一个会话的成本。 */
function estimateCost(tokens, model, blended) {
  const prices = pricesForModel(model);
  const missPrice = blended?.miss ?? prices.miss.offPeak / 1e6;
  const hitPrice = blended?.hit ?? prices.hit.offPeak / 1e6;
  const outPrice = blended?.out ?? prices.output.offPeak / 1e6;
  return (
    (int(tokens?.uncachedInput) + int(tokens?.cacheWrite)) * missPrice +
    int(tokens?.cacheRead) * hitPrice +
    int(tokens?.output) * outPrice
  );
}

function normalizeRange(rangeDays) {
  if (rangeDays === 0 || rangeDays === 'all') return 0;
  const n = int(rangeDays);
  if (n === 7) return 7;
  if (n === 90) return 90;
  return 30;
}

export class DashboardEngine {
  /**
   * @param {{dataRoot?:string, cacheDir?:string, logger?:object, version?:string}} [options]
   */
  constructor(options = {}) {
    this.dataRoot = options.dataRoot || process.env.DSH_HOME || path.join(os.homedir(), '.dsh');
    this.cacheDir = options.cacheDir || path.join(process.cwd(), 'data');
    this.cacheFile = path.join(this.cacheDir, 'cache.json');
    this.logger = options.logger || console;
    this.version = options.version || '0.1.0';

    /** @type {Map<string, {file:string, mtimeMs:number, size:number, summary:object}>} */
    this.projections = new Map();
    /** @type {Map<string, {path:string, mtimeMs:number, size:number}>} */
    this.logIndex = new Map();
    /** @type {Map<string, {mtimeMs:number, size:number, summary:object|null}>} */
    this.logSummaries = new Map();
    /** @type {Map<string, {mtimeMs:number, size:number, parsed:object}>} */
    this.detailCache = new Map();
    this.workspaces = { bySession: new Map(), workspaces: [], archived: new Set() };

    this.warmedAt = null;
    this.lastLogScanAt = 0;
    this.lastPersistAt = 0;
    this.disposed = false;
    this.readyPromise = null;
    this.progress = {
      phase: 'idle',
      done: 0,
      total: 0,
      startedAt: null,
      finishedAt: null,
      error: null,
    };
  }

  /* ---------------------------------------------------------------- */
  /* 生命周期                                                         */
  /* ---------------------------------------------------------------- */

  /** 启动预热（幂等）。 */
  warm() {
    if (this.readyPromise === null) {
      this.readyPromise = this.#warm().catch((error) => {
        this.progress.phase = 'error';
        this.progress.error = error instanceof Error ? error.message : String(error);
        this.progress.finishedAt = Date.now();
        throw error;
      });
    }
    return this.readyPromise;
  }

  async #warm() {
    if (this.disposed) return;
    this.progress = { phase: 'scan', done: 0, total: 0, startedAt: Date.now(), finishedAt: null, error: null };
    await this.#loadDiskCache();
    await this.#refreshProjections();
    this.workspaces = await scanWorkspaces(this.dataRoot);
    const logs = await scanLogs(this.dataRoot);
    this.logIndex = logs;
    this.lastLogScanAt = Date.now();

    const stale = [];
    for (const [key, info] of logs) {
      const cached = this.logSummaries.get(key);
      if (!cached || cached.mtimeMs !== info.mtimeMs || cached.size !== info.size) stale.push([key, info]);
    }

    this.progress.total = logs.size;
    this.progress.done = logs.size - stale.length;
    this.progress.phase = stale.length > 0 ? 'parse' : 'ready';

    let changed = 0;
    await mapPool(
      stale,
      SCAN_CONCURRENCY,
      async ([key, info]) => {
        let summary = null;
        try {
          const parsed = await parseLog(info.path, { keepTurns: false });
          summary = logSummaryOf(parsed);
        } catch (error) {
          this.logger?.warn?.(`[session-dashboard] 解析日志失败 ${key}: ${error instanceof Error ? error.message : String(error)}`);
        }
        this.logSummaries.set(key, { mtimeMs: info.mtimeMs, size: info.size, summary });
        changed += 1;
        this.progress.done += 1;
      },
      () => {}
    );

    for (const key of [...this.logSummaries.keys()]) {
      if (!logs.has(key)) this.logSummaries.delete(key);
    }

    this.warmedAt = Date.now();
    this.progress.phase = 'ready';
    this.progress.finishedAt = this.warmedAt;
    if (changed > 0) await this.#persistCache(true);
  }

  dispose() {
    this.disposed = true;
    this.projections.clear();
    this.logIndex.clear();
    this.logSummaries.clear();
    this.detailCache.clear();
  }

  status() {
    return {
      ok: this.progress.phase !== 'error',
      version: this.version,
      dataRoot: this.dataRoot,
      warmedAt: this.warmedAt,
      progress: { ...this.progress },
      projections: this.projections.size,
      logFiles: this.logIndex.size,
      logSummaries: this.logSummaries.size,
      workspaces: this.workspaces.workspaces.length,
    };
  }

  /* ---------------------------------------------------------------- */
  /* 缓存                                                             */
  /* ---------------------------------------------------------------- */

  async #loadDiskCache() {
    try {
      const raw = JSON.parse(await fsp.readFile(this.cacheFile, 'utf8'));
      if (!raw || raw.version !== CACHE_VERSION || typeof raw.logs !== 'object') return;
      for (const [key, value] of Object.entries(raw.logs)) {
        if (!value || !Number.isFinite(value.mtimeMs) || !Number.isFinite(value.size)) continue;
        this.logSummaries.set(key, {
          mtimeMs: value.mtimeMs,
          size: value.size,
          summary: value.summary && typeof value.summary === 'object' ? value.summary : null,
        });
      }
    } catch {
      /* 无缓存 / 缓存损坏：忽略，走全量解析 */
    }
  }

  async #persistCache(force = false) {
    const now = Date.now();
    if (!force && now - this.lastPersistAt < PERSIST_THROTTLE_MS) return;
    this.lastPersistAt = now;
    const logs = {};
    for (const [key, entry] of this.logSummaries) {
      logs[key] = { mtimeMs: entry.mtimeMs, size: entry.size, summary: entry.summary };
    }
    try {
      await fsp.mkdir(this.cacheDir, { recursive: true });
      const tmp = `${this.cacheFile}.tmp`;
      await fsp.writeFile(
        tmp,
        JSON.stringify({ version: CACHE_VERSION, savedAt: now, dataRoot: this.dataRoot, logs }),
        'utf8'
      );
      await fsp.rename(tmp, this.cacheFile);
    } catch (error) {
      this.logger?.warn?.(`[session-dashboard] 缓存写入失败: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /* ---------------------------------------------------------------- */
  /* 刷新                                                             */
  /* ---------------------------------------------------------------- */

  async #refreshProjections() {
    const next = await scanProjections(this.dataRoot);
    this.projections = next;
    return next;
  }

  /** 轻量重扫日志目录；变化的日志就地重解析（keepTurns=false）。 */
  async #refreshLogs(force = false) {
    const now = Date.now();
    if (!force && now - this.lastLogScanAt < LOG_SCAN_THROTTLE_MS) return;
    this.lastLogScanAt = now;
    const logs = await scanLogs(this.dataRoot);
    this.logIndex = logs;

    const stale = [];
    for (const [key, info] of logs) {
      const cached = this.logSummaries.get(key);
      if (!cached || cached.mtimeMs !== info.mtimeMs || cached.size !== info.size) stale.push([key, info]);
    }
    if (stale.length === 0) return;

    await mapPool(stale, SCAN_CONCURRENCY, async ([key, info]) => {
      try {
        const parsed = await parseLog(info.path, { keepTurns: false });
        this.logSummaries.set(key, {
          mtimeMs: info.mtimeMs,
          size: info.size,
          summary: logSummaryOf(parsed),
        });
      } catch {
        this.logSummaries.set(key, { mtimeMs: info.mtimeMs, size: info.size, summary: null });
      }
    });
    for (const key of [...this.logSummaries.keys()]) {
      if (!logs.has(key)) this.logSummaries.delete(key);
    }
    await this.#persistCache();
  }

  /* ---------------------------------------------------------------- */
  /* 会话视图                                                         */
  /* ---------------------------------------------------------------- */

  #workspaceOf(key, cwd) {
    const entry = this.workspaces.bySession.get(key);
    if (entry) return { workspace: entry.workspace, workspacePath: entry.path || cwd || '', archived: Boolean(entry.archived) };
    return { workspace: basenameOf(cwd) || '默认工作区', workspacePath: cwd || '', archived: this.workspaces.archived.has(key) };
  }

  /**
   * 单会话摘要视图（总览列表 / 明细头部共用）。
   * @param {string} key
   * @param {ReturnType<typeof computeBlendedPrice>} blended
   * @param {number} now
   */
  #sessionView(key, blended, now) {
    const proj = this.projections.get(key);
    if (!proj) return null;
    const summary = proj.summary;
    const logEntry = this.logSummaries.get(key);
    const log = logEntry?.summary || null;
    const logInfo = this.logIndex.get(key);
    const cwd = summary.cwd || log?.cwd || '';
    const workspace = this.#workspaceOf(key, cwd);
    const tokens = summary.tokens && summary.tokens.total > 0 ? summary.tokens : log?.tokens || emptyTokens();
    const totalTokens = int(tokens.uncachedInput) + int(tokens.cacheRead) + int(tokens.cacheWrite) + int(tokens.output);
    const turns = summary.turns || log?.turnCount || 0;
    const steps = summary.steps || log?.stepCount || 0;

    const logCost = log && Number.isFinite(log.costCny) ? log.costCny : null;
    const estimated = logCost === null;
    const costCny = logCost === null ? estimateCost(tokens, summary.model || log?.models?.[0]?.model, blended) : logCost;

    const lastActive = maxOf(summary.lastPromptAt, log?.lastTime, summary.createdAt, logInfo?.mtimeMs);
    const lastActiveAt = lastActive === null ? null : Math.round(lastActive);
    const running = Boolean(summary.open) && lastActiveAt !== null && now - lastActiveAt < RUNNING_WINDOW_MS;

    const topModel = log?.models?.length
      ? { model: log.models[0].model, provider: log.models[0].provider }
      : { model: summary.model, provider: summary.provider };

    return {
      id: sessionIdOf(key),
      key,
      title: summary.title || log?.title || `会话 ${key.slice(0, 8)}`,
      workspace: workspace.workspace,
      workspacePath: workspace.workspacePath,
      archived: workspace.archived,
      cwd,
      model: topModel.model || null,
      provider: topModel.provider || null,
      preset: summary.preset || log?.preset || null,
      status: workspace.archived ? 'archived' : running ? 'running' : 'idle',
      createdAt: summary.createdAt,
      lastActiveAt,
      turns,
      steps,
      durationMs: (summary.llmMs || 0) + (summary.toolMs || 0),
      tokens: {
        uncachedInput: int(tokens.uncachedInput),
        cacheRead: int(tokens.cacheRead),
        cacheWrite: int(tokens.cacheWrite),
        output: int(tokens.output),
        total: totalTokens,
      },
      costCny: roundCny(costCny),
      costEstimated: estimated || Boolean(log?.costEstimated),
      toolCalls: log?.toolCalls ?? 0,
      toolErrors: log?.toolErrors ?? 0,
      hasLog: Boolean(logInfo),
      logUpdatedAt: logInfo?.mtimeMs ?? null,
      source: log ? 'log' : 'projection',
    };
  }

  /* ---------------------------------------------------------------- */
  /* 总览                                                             */
  /* ---------------------------------------------------------------- */

  /**
   * @param {{rangeDays?: number, now?: number}} [options]
   */
  async overview(options = {}) {
    await this.warm();
    const now = Number.isFinite(options.now) ? options.now : Date.now();
    await this.#refreshProjections();
    await this.#refreshLogs();

    const keys = [...this.projections.keys()];
    const summaries = keys.map((key) => this.logSummaries.get(key)?.summary || null);
    const blended = computeBlendedPrice(summaries);
    const sessions = [];
    for (const key of keys) {
      const view = this.#sessionView(key, blended, now);
      if (view) sessions.push(view);
    }
    sessions.sort((a, b) => (b.lastActiveAt || 0) - (a.lastActiveAt || 0));

    const totals = {
      sessions: sessions.length,
      workspaces: this.workspaces.workspaces.length,
      turns: 0,
      steps: 0,
      toolCalls: 0,
      toolErrors: 0,
      tokens: emptyTokens(),
      costCny: 0,
      active24h: 0,
      running: 0,
      archived: 0,
      withLogs: 0,
      costEstimatedSessions: 0,
    };
    const modelMap = new Map();
    const toolMap = new Map();

    const addModel = (name, provider, patch) => {
      const model = name || '未知模型';
      const prov = provider || '';
      const key = `${prov}::${model}`;
      let entry = modelMap.get(key);
      if (!entry) {
        entry = { key, model, provider: prov || null, sessions: 0, calls: 0, tokens: 0, costCny: 0, estimated: false };
        modelMap.set(key, entry);
      }
      entry.sessions += patch.sessions || 0;
      entry.calls += patch.calls || 0;
      entry.tokens += patch.tokens || 0;
      entry.costCny += patch.costCny || 0;
      if (patch.estimated) entry.estimated = true;
    };
    const addTool = (name, calls, errors) => {
      const tool = name || '未知工具';
      let entry = toolMap.get(tool);
      if (!entry) {
        entry = { name: tool, calls: 0, errors: 0 };
        toolMap.set(tool, entry);
      }
      entry.calls += int(calls);
      entry.errors += int(errors);
    };

    for (const session of sessions) {
      totals.turns += session.turns;
      totals.steps += session.steps;
      totals.toolCalls += session.toolCalls;
      totals.toolErrors += session.toolErrors;
      addTokens(totals.tokens, session.tokens);
      totals.costCny += session.costCny;
      if (session.status === 'running') totals.running += 1;
      if (session.archived) totals.archived += 1;
      if (session.hasLog) totals.withLogs += 1;
      if (session.costEstimated) totals.costEstimatedSessions += 1;
      if (Number.isFinite(session.lastActiveAt) && now - session.lastActiveAt < 24 * 3600 * 1000) totals.active24h += 1;

      const summary = this.logSummaries.get(session.key)?.summary || null;
      if (summary?.models?.length) {
        for (const model of summary.models) {
          addModel(model.model, model.provider, {
            sessions: 1,
            calls: model.calls,
            tokens: model.tokens,
            costCny: model.costCny,
            estimated: model.estimated,
          });
        }
      } else if (session.model) {
        addModel(session.model, session.provider, {
          sessions: 1,
          tokens: session.tokens.total,
          costCny: session.costCny,
          estimated: session.costEstimated,
        });
      }
      for (const tool of summary?.tools || []) addTool(tool.name, tool.calls, tool.errors);
    }

    totals.tokens.total =
      totals.tokens.uncachedInput + totals.tokens.cacheRead + totals.tokens.cacheWrite + totals.tokens.output;
    totals.costCny = roundCny(totals.costCny);

    const rangeDays = normalizeRange(options.rangeDays);
    const windowDays = rangeDays > 0 ? rangeDays : Math.min(MAX_DAILY_DAYS, 120);
    const keysDays = dayKeysEndingToday(windowDays, now);
    const dayMap = new Map(keysDays.map((date) => [date, emptyDay(date)]));

    for (const session of sessions) {
      const summary = this.logSummaries.get(session.key)?.summary || null;
      const seen = new Set();
      if (summary?.daily?.length) {
        for (const day of summary.daily) {
          const target = dayMap.get(day.date);
          if (!target) continue;
          target.turns += int(day.turns);
          target.prompts += int(day.prompts);
          target.tokens += int(day.tokens);
          target.costCny += Number.isFinite(day.costCny) ? day.costCny : 0;
          target.calls += int(day.calls);
          target.tools += int(day.tools);
          if (!seen.has(day.date)) {
            target.sessions += 1;
            seen.add(day.date);
          }
        }
      }
      const flagTime = session.lastActiveAt;
      if (Number.isFinite(flagTime)) {
        const date = localDateKey(flagTime);
        const target = date ? dayMap.get(date) : null;
        if (target && !seen.has(date)) {
          target.sessions += 1;
          if (!summary?.daily?.length) target.prompts += 1;
        }
      }
    }

    const daily = keysDays.map((date) => {
      const day = dayMap.get(date) || emptyDay(date);
      return { ...day, costCny: roundCny(day.costCny) };
    });

    const models = [...modelMap.values()]
      .map((model) => ({ ...model, costCny: roundCny(model.costCny) }))
      .sort((a, b) => b.tokens - a.tokens || b.sessions - a.sessions);
    const tools = [...toolMap.values()].sort((a, b) => b.calls - a.calls || a.name.localeCompare(b.name));

    return {
      ok: true,
      generatedAt: Date.now(),
      version: this.version,
      dataRoot: this.dataRoot,
      range: {
        days: rangeDays,
        from: keysDays[0],
        to: keysDays[keysDays.length - 1],
      },
      coverage: {
        sessions: sessions.length,
        withLogs: totals.withLogs,
        logCoveragePct: sessions.length > 0 ? roundCny((totals.withLogs / sessions.length) * 100) : 0,
        costEstimatedSessions: totals.costEstimatedSessions,
        timelineTokens: summaries.reduce((sum, s) => sum + int(s?.tokens?.total), 0),
      },
      totals,
      models,
      tools,
      daily,
      sessions,
      pricing: {
        source: PRICING_SOURCE_URL,
        snapshot: PRICING_SNAPSHOT_DATE,
        note: '按逐次调用的发生时间判定峰谷计价；无日志会话用全机混合单价估算并标记。',
      },
    };
  }

  /* ---------------------------------------------------------------- */
  /* 明细                                                             */
  /* ---------------------------------------------------------------- */

  /**
   * @param {string} rawId sessionId 或投影 key
   */
  async detail(rawId) {
    await this.warm();
    const key = sessionKey(rawId);
    if (!key) return { ok: false, status: 400, error: '无效的会话 id' };
    await this.#refreshProjections();
    await this.#refreshLogs();

    const view = this.#sessionView(key, computeBlendedPrice([...this.logSummaries.values()].map((e) => e.summary)), Date.now());
    if (!view) return { ok: false, status: 404, error: '会话不存在或尚未生成投影' };

    const logInfo = this.logIndex.get(key);
    let parsed = null;
    if (logInfo) {
      const cached = this.detailCache.get(key);
      if (cached && cached.mtimeMs === logInfo.mtimeMs && cached.size === logInfo.size) {
        parsed = cached.parsed;
        // 命中后移到队尾，维持 LRU
        this.detailCache.delete(key);
        this.detailCache.set(key, cached);
      } else {
        try {
          parsed = await parseLog(logInfo.path, { keepTurns: true });
        } catch {
          parsed = null;
        }
        if (parsed) {
          this.detailCache.set(key, { mtimeMs: logInfo.mtimeMs, size: logInfo.size, parsed });
          while (this.detailCache.size > DETAIL_CACHE_LIMIT) {
            const oldest = this.detailCache.keys().next().value;
            if (oldest === undefined) break;
            this.detailCache.delete(oldest);
          }
        }
      }
    }

    let turns = [];
    let source = 'projection';
    let daily = [];
    let models = [];
    let tools = [];
    let costCny = view.costCny;
    let costEstimated = view.costEstimated;
    const tokens = view.tokens;

    if (parsed) {
      source = 'log';
      turns = parsed.turns;
      daily = parsed.daily;
      models = parsed.models;
      tools = parsed.tools;
      costCny = roundCny(parsed.costCny);
      costEstimated = parsed.costEstimated;
    }

    if (turns.length === 0) {
      const outlineTurns = Array.isArray(this.projections.get(key)?.summary?.outline?.turns)
        ? this.projections.get(key).summary.outline.turns
        : [];
      turns = outlineTurns.map((turn) => ({
        turn: turn.turn,
        startTime: null,
        endTime: null,
        durationMs: null,
        steps: null,
        toolCalls: null,
        toolErrors: null,
        retries: 0,
        reason: null,
        tokens: emptyTokens(),
        costCny: 0,
        estimated: true,
        models: [],
        tools: [],
        calls: 0,
        prompt: turn.prompt,
        response: turn.response,
        outlineOnly: true,
      }));
    }

    const logTokens = parsed?.totals || null;
    return {
      ok: true,
      generatedAt: Date.now(),
      source,
      outlineOnly: turns.length > 0 && turns.every((turn) => turn.outlineOnly === true),
      session: view,
      tokens,
      logTokens,
      costCny,
      costEstimated,
      turns,
      models,
      tools,
      daily,
      coverage: {
        hasLog: Boolean(logInfo),
        logFile: logInfo?.path ? path.basename(logInfo.path) : null,
        logUpdatedAt: logInfo?.mtimeMs ?? null,
        turnCount: turns.length,
        retainedTextLimit: TEXT_LIMIT_FULL,
        truncated: parsed?.truncated === true,
      },
      pricing: {
        source: PRICING_SOURCE_URL,
        snapshot: PRICING_SNAPSHOT_DATE,
      },
    };
  }
}

export { sessionKey, sessionIdOf };
