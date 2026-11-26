/**
 * 数据层：只读扫描 ~/.dsh，把「会话投影缓存」与「会话日志」解析成仪表盘数据。
 *
 * 数据源 A（权威总量、标题、模型、轮次）：
 *   <dataRoot>/storages/session_projcache/sessions/*.json
 *   → record.rows.tokenUsage.val.totals / sessionStats / title / modelSelection /
 *     workingDirectory / agentPreset / turnOutline / sessionListMetadata
 *
 * 数据源 B（逐轮对话、逐次调用、工具调用、时间线）：
 *   <dataRoot>/sessions/<workspaceSlug>/<sessionDir>/session{,.v2,.v3,.v4}.jsonl.zstd
 *   同一目录多种格式时按 v4 > v3 > 无版本 > v2 只取一个。
 *
 * 数据源 C（工作区名称、归档状态）：<dataRoot>/storages/workspace.json
 *
 * 解压用 Node 内置 zlib.zstdDecompressSync，零 npm 依赖；坏行/坏文件跳过不抛。
 */

import fsp from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';

import { callCost, localDateKey, pricesForModel, tierOf } from './pricing.js';

export const PROJ_SUBDIR = path.join('storages', 'session_projcache', 'sessions');
export const WORKSPACE_FILE = path.join('storages', 'workspace.json');
export const LOGS_SUBDIR = 'sessions';
export const SCAN_CONCURRENCY = 4;
export const TEXT_LIMIT_FULL = 4000;
export const TEXT_LIMIT_OUTLINE = 260;

const LOG_RE = /^session(\.[a-z0-9]+)?\.jsonl\.zstd$/;
const FORMAT_RANK = new Map([
  ['session.v4.jsonl.zstd', 0],
  ['session.v3.jsonl.zstd', 1],
  ['session.jsonl.zstd', 2],
  ['session.v2.jsonl.zstd', 3],
]);

const MAX_DAILY_DAYS = 400;

/* ------------------------------------------------------------------ */
/* 小工具                                                              */
/* ------------------------------------------------------------------ */

function int(v) {
  return Number.isFinite(v) ? Math.trunc(v) : 0;
}

function isoOrNull(ms) {
  return Number.isFinite(ms) ? ms : null;
}

function clip(text, limit) {
  const s = typeof text === 'string' ? text : '';
  if (s.length <= limit) return s;
  return `${s.slice(0, limit)}…`;
}

function cleanText(text) {
  return String(text ?? '').replace(/\r\n/g, '\n').replace(/\u0000/g, '').trim();
}

function rowVal(rows, key) {
  const row = rows && rows[key];
  return row && row.val !== undefined && row.val !== null ? row.val : null;
}

/** 'session-<uuid>' → '<uuid>'；'orchestrator-<hash>' 原样。 */
export function sessionKey(raw) {
  if (typeof raw !== 'string' || raw.length === 0) return '';
  const name = path.basename(raw);
  const stem = name.endsWith('.json') ? name.slice(0, -5) : name;
  return stem.startsWith('session-') ? stem.slice('session-'.length) : stem;
}

/** key → 完整 sessionId（UI / openSession 使用）。 */
export function sessionIdOf(key) {
  if (typeof key !== 'string' || key.length === 0) return '';
  if (key.startsWith('orchestrator-') || key.startsWith('subagent-') || key.startsWith('parent-')) return key;
  return `session-${key}`;
}

async function readJson(file) {
  try {
    return JSON.parse(await fsp.readFile(file, 'utf8'));
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ */
/* 投影缓存                                                            */
/* ------------------------------------------------------------------ */

/** 读取单个投影缓存文件，产出会话摘要。 */
export function parseProjection(raw, key) {
  const record = raw && typeof raw === 'object' ? raw.record : null;
  const rows = record && typeof record.rows === 'object' ? record.rows : {};
  const identity = record && typeof record.identity === 'object' ? record.identity : {};

  const totals = rowVal(rows, 'tokenUsage')?.totals ?? {};
  const tokens = {
    uncachedInput: int(totals.uncachedInputTokens),
    cacheRead: int(totals.cacheReadTokens),
    cacheWrite: int(totals.cacheWriteTokens),
    output: int(totals.outputTokens),
  };
  tokens.total = tokens.uncachedInput + tokens.cacheRead + tokens.cacheWrite + tokens.output;

  const stats = rowVal(rows, 'sessionStats') ?? {};
  const lastUsed = rowVal(rows, 'modelSelection')?.lastUsed ?? null;
  const outline = rowVal(rows, 'turnOutline') ?? {};
  const listMeta = rowVal(rows, 'sessionListMetadata') ?? {};
  const title = rowVal(rows, 'title');
  const cwd = rowVal(rows, 'workingDirectory') || identity.cwd || '';
  const goal = rowVal(rows, 'goal');

  const createdAt = Number.isFinite(identity.createdAt) ? identity.createdAt : null;
  const lastPromptAt = Number.isFinite(listMeta.lastPromptAt) ? listMeta.lastPromptAt : null;

  const turns = Array.isArray(outline.turns)
    ? outline.turns
        .filter((t) => t && typeof t === 'object')
        .map((t) => ({
          turn: int(t.turn),
          seq: int(t.seq),
          prompt: clip(cleanText(t.prompt), TEXT_LIMIT_OUTLINE * 2),
          response: clip(cleanText(t.response), TEXT_LIMIT_OUTLINE * 2),
        }))
    : [];

  return {
    key,
    id: sessionIdOf(key),
    title: typeof title === 'string' && title.trim() ? title.trim() : '',
    cwd,
    createdAt,
    lastPromptAt,
    model: typeof lastUsed?.model === 'string' ? lastUsed.model : null,
    provider: typeof lastUsed?.provider === 'string' ? lastUsed.provider : null,
    preset: rowVal(rows, 'agentPreset') || null,
    goalObjective: goal && typeof goal === 'object' ? goal.objective ?? null : null,
    tokens,
    turns: int(stats.turns),
    steps: int(stats.steps),
    llmMs: int(stats.llmMs),
    toolMs: int(stats.toolMs),
    lastTurn: int(stats.lastTurn),
    open: Boolean(stats.openStep && Number.isFinite(stats.openStep.startTime)),
    openSince: stats.openStep && Number.isFinite(stats.openStep.startTime) ? stats.openStep.startTime : null,
    blank: Boolean(listMeta.blank),
    outline,
  };
}

/** 扫描全部投影缓存；返回 Map<key, {file, mtimeMs, size, summary}>。 */
export async function scanProjections(dataRoot) {
  const dir = path.join(dataRoot, PROJ_SUBDIR);
  const out = new Map();
  let names;
  try {
    names = await fsp.readdir(dir);
  } catch {
    return out;
  }
  await Promise.all(
    names
      .filter((name) => name.endsWith('.json'))
      .map(async (name) => {
        const file = path.join(dir, name);
        const key = sessionKey(name);
        if (!key) return;
        let stat;
        let raw;
        try {
          stat = await fsp.stat(file);
          raw = JSON.parse(await fsp.readFile(file, 'utf8'));
        } catch {
          return;
        }
        const summary = parseProjection(raw, key);
        out.set(key, { file, mtimeMs: stat.mtimeMs, size: stat.size, summary });
      })
  );
  return out;
}

/* ------------------------------------------------------------------ */
/* 工作区 / 归档                                                       */
/* ------------------------------------------------------------------ */

/** 读取 workspace.json，返回 {bySession: Map<key, {workspace,path,archived}>, titles}。 */
export async function scanWorkspaces(dataRoot) {
  const file = path.join(dataRoot, WORKSPACE_FILE);
  const raw = await readJson(file);
  const bySession = new Map();
  const workspaces = [];
  const archived = new Set();

  const global = raw && raw.global;
  if (global && Array.isArray(global.archivedSessionIds)) {
    for (const id of global.archivedSessionIds) {
      const key = sessionKey(id);
      if (key) archived.add(key);
    }
  }

  const table = raw && raw.tables && raw.tables.workspaces;
  if (table && typeof table === 'object') {
    for (const [id, value] of Object.entries(table)) {
      if (!value || typeof value !== 'object') continue;
      const title = typeof value.title === 'string' && value.title.trim() ? value.title.trim() : path.basename(value.path || '未命名工作区');
      const pathValue = typeof value.path === 'string' ? value.path : '';
      workspaces.push({ id, title, path: pathValue });
      if (Array.isArray(value.sessionIds)) {
        for (const sid of value.sessionIds) {
          const key = sessionKey(sid);
          if (key) bySession.set(key, { workspace: title, path: pathValue });
        }
      }
    }
  }

  for (const key of archived) {
    const entry = bySession.get(key);
    if (entry) entry.archived = true;
  }

  return { bySession, workspaces, archived };
}

/* ------------------------------------------------------------------ */
/* 日志发现                                                            */
/* ------------------------------------------------------------------ */

function pickLogName(names) {
  let best = null;
  let bestRank = Infinity;
  for (const name of names) {
    if (!LOG_RE.test(name)) continue;
    let rank = FORMAT_RANK.get(name);
    if (rank === undefined) {
      const m = /^session\.v(\d+)\.jsonl\.zstd$/.exec(name);
      rank = 4 - 1 / ((m ? Number(m[1]) : 1) + 1);
    }
    if (rank < bestRank) {
      bestRank = rank;
      best = name;
    }
  }
  return best;
}

/**
 * 扫描会话日志目录；返回 Map<key, {path, mtimeMs, size}>。
 * 同一 session 目录出现多种格式时只取优先级最高的一个。
 */
export async function scanLogs(dataRoot) {
  const base = path.join(dataRoot, LOGS_SUBDIR);
  const out = new Map();
  let workspaceDirs;
  try {
    workspaceDirs = await fsp.readdir(base, { withFileTypes: true });
  } catch {
    return out;
  }

  for (const workspaceDir of workspaceDirs) {
    if (!workspaceDir.isDirectory()) continue;
    const workspacePath = path.join(base, workspaceDir.name);
    let sessionDirs;
    try {
      sessionDirs = await fsp.readdir(workspacePath, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const sessionDir of sessionDirs) {
      if (!sessionDir.isDirectory()) continue;
      const dirPath = path.join(workspacePath, sessionDir.name);
      let files;
      try {
        files = await fsp.readdir(dirPath);
      } catch {
        continue;
      }
      const name = pickLogName(files);
      if (!name) continue;
      const full = path.join(dirPath, name);
      let stat;
      try {
        stat = await fsp.stat(full);
      } catch {
        continue;
      }
      const key = sessionKey(sessionDir.name);
      if (!key) continue;
      const prev = out.get(key);
      if (prev === undefined || stat.mtimeMs > prev.mtimeMs) {
        out.set(key, { path: full, mtimeMs: stat.mtimeMs, size: stat.size });
      }
    }
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* 日志解析                                                            */
/* ------------------------------------------------------------------ */

const ZSTD_MAGIC = 0xfd2fb528;

/**
 * 求一个 zstd frame 的结束偏移（RFC 8878 的 frame header + block 布局）。
 * 返回 -1 = 数据不完整；-2 = 不是 zstd frame。
 */
function zstdFrameEnd(buffer, offset) {
  if (offset + 4 > buffer.length) return -1;
  const magic = buffer.readUInt32LE(offset);
  // skippable frame: magic 0x184D2A50..0x184D2A5F + 4 字节长度 + 负载
  if (magic >= 0x184d2a50 && magic <= 0x184d2a5f) {
    if (offset + 8 > buffer.length) return -1;
    const size = buffer.readUInt32LE(offset + 4);
    const end = offset + 8 + size;
    return end <= buffer.length ? end : -1;
  }
  if (magic !== ZSTD_MAGIC) return -2;

  let p = offset + 4;
  if (p >= buffer.length) return -1;
  const descriptor = buffer[p];
  p += 1;
  const fcsFlag = (descriptor >> 6) & 0x3;
  const singleSegment = ((descriptor >> 5) & 0x1) !== 0;
  const checksum = ((descriptor >> 2) & 0x1) !== 0;
  const dictFlag = descriptor & 0x3;

  if (!singleSegment) p += 1;
  p += dictFlag === 1 ? 1 : dictFlag === 2 ? 2 : dictFlag === 3 ? 4 : 0;
  if (fcsFlag === 0) {
    if (singleSegment) p += 1;
  } else if (fcsFlag === 1) p += 2;
  else if (fcsFlag === 2) p += 4;
  else p += 8;
  if (p > buffer.length) return -1;

  for (;;) {
    if (p + 3 > buffer.length) return -1;
    const header = buffer[p] | (buffer[p + 1] << 8) | (buffer[p + 2] << 16);
    p += 3;
    const last = (header & 0x1) !== 0;
    const type = (header >> 1) & 0x3;
    const size = header >> 3;
    if (type === 1) p += 1;
    else if (type === 0 || type === 2) p += size;
    else return -2;
    if (p > buffer.length) return -1;
    if (last) break;
  }
  if (checksum) p += 4;
  return p <= buffer.length ? p : -1;
}

/**
 * 解压会话日志（可能包含多个连续 zstd frame，且写入中的最后一段帧不完整）。
 *
 * 为什么不用 zlib.zstdDecompressSync 一次解完：DSH 桌面宿主内置的 Node 24.21
 * 只解第一个 frame（实测输出仅 219 字节的 session 头），而独立 Node 24.22 会
 * 拼接全部 frame。逐帧解析 + 逐帧解压对两个版本都成立，并天然容忍尾部残帧。
 */
const MAX_DECOMPRESSED_BYTES = 64 * 1024 * 1024;

async function decompressLog(buffer) {
  const parts = [];
  let offset = 0;
  let totalBytes = 0;
  let truncated = false;
  let frames = 0;

  while (offset < buffer.length) {
    const remaining = MAX_DECOMPRESSED_BYTES - totalBytes;
    if (remaining <= 0) {
      truncated = true;
      break;
    }
    const end = zstdFrameEnd(buffer, offset);
    if (end === -2) {
      // 不认识的字节：退回一次性解压剩余部分
      try {
        const chunk = zlib.zstdDecompressSync(buffer.subarray(offset), { maxOutputLength: remaining });
        totalBytes += chunk.length;
        parts.push(chunk);
      } catch {
        truncated = true;
      }
      offset = buffer.length;
      break;
    }
    if (end === -1) {
      truncated = true;
      break;
    }
    const frame = buffer.subarray(offset, end);
    if (frame.length > 4) {
      try {
        const chunk = zlib.zstdDecompressSync(frame, { maxOutputLength: remaining });
        totalBytes += chunk.length;
        parts.push(chunk);
        frames += 1;
      } catch {
        truncated = true;
      }
    }
    offset = end;
  }

  if (frames === 0 && parts.length === 0) {
    try {
      return {
        text: zlib.zstdDecompressSync(buffer, { maxOutputLength: MAX_DECOMPRESSED_BYTES }).toString('utf8'),
        truncated: false,
      };
    } catch {
      return { text: '', truncated: true };
    }
  }
  return { text: Buffer.concat(parts, totalBytes).toString('utf8'), truncated };
}

function blockText(blocks) {
  if (!Array.isArray(blocks)) return '';
  const parts = [];
  for (const block of blocks) {
    if (block && block.type === 'text' && typeof block.text === 'string') parts.push(block.text);
  }
  return cleanText(parts.join('\n'));
}

function newTurn(turn) {
  return {
    turn,
    startTime: null,
    endTime: null,
    promptParts: [],
    responseText: '',
    steps: new Set(),
    tools: new Map(),
    toolCalls: 0,
    toolErrors: 0,
    retries: 0,
    reason: null,
    tokens: { uncachedInput: 0, cacheRead: 0, cacheWrite: 0, output: 0, total: 0 },
    costCny: 0,
    estimated: false,
    models: new Map(),
    calls: 0,
  };
}

function ensureTurn(turns, turnNumber) {
  const n = Number.isFinite(turnNumber) ? Math.trunc(turnNumber) : 0;
  let turn = turns.get(n);
  if (!turn) {
    turn = newTurn(n);
    turns.set(n, turn);
  }
  return turn;
}

function toolEntry(map, name) {
  const key = typeof name === 'string' && name ? name : '未知工具';
  let entry = map.get(key);
  if (!entry) {
    entry = { name: key, calls: 0, errors: 0 };
    map.set(key, entry);
  }
  return entry;
}

function modelEntry(map, model, provider) {
  const name = typeof model === 'string' && model ? model : '未知模型';
  const prov = typeof provider === 'string' && provider ? provider : '';
  const key = `${prov}::${name}`;
  let entry = map.get(key);
  if (!entry) {
    entry = { key, model: name, provider: prov || null, calls: 0, tokens: 0, costCny: 0, estimated: false };
    map.set(key, entry);
  }
  return entry;
}

/**
 * 解析一个会话日志。
 *
 * @param {string} file
 * @param {{keepTurns?: boolean}} [options] keepTurns=true 时保留逐轮 prompt/response 文本
 * @returns {Promise<object|null>} 解析结果；文件缺失/解压失败返回 null
 */
export async function parseLog(file, options = {}) {
  const keepTurns = options.keepTurns !== false;
  let text = '';
  let truncated = false;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    let buf;
    try {
      buf = await fsp.readFile(file);
    } catch {
      if (attempt === 1) return null;
      await new Promise((resolve) => setTimeout(resolve, 120));
      continue;
    }
    const decoded = await decompressLog(buf);
    text = decoded.text;
    truncated = decoded.truncated;
    if (text.length > 0) break;
    await new Promise((resolve) => setTimeout(resolve, 120));
  }
  if (!text) return null;

  const turns = new Map();
  const sessionTools = new Map();
  const sessionModels = new Map();
  const callIndex = new Map(); // callId -> {turn, name}
  const days = new Map();
  const totals = { uncachedInput: 0, cacheRead: 0, cacheWrite: 0, output: 0, total: 0 };
  const costParts = { miss: 0, hit: 0, out: 0, peak: 0, total: 0 };
  let costCny = 0;
  let costEstimated = false;
  let calls = 0;
  let toolCalls = 0;
  let toolErrors = 0;
  let stepCount = 0;
  let firstTime = null;
  let lastTime = null;
  let meta = { id: null, cwd: null, createdAt: null, preset: null };
  let title = null;
  let activeTurn = null;
  let badLines = 0;

  const bumpDay = (time, patch) => {
    const key = localDateKey(time);
    if (!key) return;
    let entry = days.get(key);
    if (!entry) {
      entry = { date: key, turns: 0, prompts: 0, tokens: 0, costCny: 0, calls: 0, tools: 0 };
      days.set(key, entry);
    }
    for (const [field, value] of Object.entries(patch)) entry[field] += value;
  };

  for (const rawLine of text.split('\n')) {
    if (!rawLine) continue;
    if (!rawLine.includes('"type":"')) continue;
    let event;
    try {
      event = JSON.parse(rawLine);
    } catch {
      badLines += 1;
      continue;
    }
    if (!event || typeof event !== 'object') continue;
    const type = event.type;
    const time = Number.isFinite(event.time) ? event.time : null;
    const data = event.data && typeof event.data === 'object' ? event.data : {};

    switch (type) {
      case 'session': {
        meta = {
          id: typeof event.id === 'string' ? event.id : meta.id,
          cwd: typeof event.cwd === 'string' ? event.cwd : meta.cwd,
          createdAt: Number.isFinite(event.createdAt) ? event.createdAt : meta.createdAt,
          preset: typeof event.agentPreset === 'string' ? event.agentPreset : meta.preset,
        };
        if (time !== null) firstTime = firstTime === null ? time : Math.min(firstTime, time);
        break;
      }
      case 'session/title': {
        if (typeof data.title === 'string' && data.title.trim()) title = data.title.trim();
        break;
      }
      case 'turn/start': {
        const turn = ensureTurn(turns, data.turn);
        if (Number.isFinite(data.turn)) activeTurn = turn.turn;
        if (time !== null) {
          turn.startTime = turn.startTime === null ? time : Math.min(turn.startTime, time);
          firstTime = firstTime === null ? time : Math.min(firstTime, time);
          lastTime = lastTime === null ? time : Math.max(lastTime, time);
          bumpDay(time, { turns: 1 });
        }
        break;
      }
      case 'turn/end': {
        const turn = ensureTurn(turns, data.turn);
        if (time !== null) {
          turn.endTime = time;
          lastTime = lastTime === null ? time : Math.max(lastTime, time);
          bumpDay(time, {});
        }
        turn.reason = data.reason && typeof data.reason === 'object' ? data.reason.kind ?? null : null;
        if (activeTurn === turn.turn) activeTurn = null;
        break;
      }
      case 'step/start': {
        const turn = ensureTurn(turns, data.turn);
        if (Number.isFinite(data.step)) {
          const size = turn.steps.size;
          turn.steps.add(data.step);
          if (turn.steps.size !== size) stepCount += 1;
        }
        break;
      }
      case 'user/message': {
        const sourceKind = data.source && typeof data.source.kind === 'string' ? data.source.kind : '';
        const isUserPrompt = sourceKind === 'user' || sourceKind === 'user-steer' || sourceKind === 'steering';
        const turnNumber = Number.isFinite(data.turn) ? data.turn : activeTurn;
        const prompt = isUserPrompt ? blockText(data.content) : '';
        if (time !== null) {
          firstTime = firstTime === null ? time : Math.min(firstTime, time);
          lastTime = lastTime === null ? time : Math.max(lastTime, time);
          if (isUserPrompt) bumpDay(time, { prompts: 1 });
        }
        if (turnNumber !== null && prompt) {
          const turn = ensureTurn(turns, turnNumber);
          if (turn.promptParts.length < 8) turn.promptParts.push(prompt);
        }
        break;
      }
      case 'assistant/message': {
        const hasTurn = Number.isFinite(data.turn);
        const turn = hasTurn ? ensureTurn(turns, data.turn) : null;
        const message = data.message && typeof data.message === 'object' ? data.message : {};
        const source = message.source && typeof message.source === 'object' ? message.source : {};
        const model = typeof source.model === 'string' ? source.model : null;
        const provider = typeof source.provider === 'string' ? source.provider : null;
        const usage = data.usage && typeof data.usage === 'object' ? data.usage : null;
        const assistantText = blockText(message.content);
        if (turn && assistantText) turn.responseText = assistantText;

        if (usage) {
          const u = {
            inputTokens: int(usage.inputTokens),
            cacheReadTokens: int(usage.cacheReadTokens),
            cacheWriteTokens: int(usage.cacheWriteTokens),
            outputTokens: int(usage.outputTokens),
          };
          const callTime = time ?? (turn ? turn.startTime : null) ?? Date.now();
          const priced = callCost(u, model, callTime);
          if (turn) {
            turn.tokens.uncachedInput += u.inputTokens;
            turn.tokens.cacheRead += u.cacheReadTokens;
            turn.tokens.cacheWrite += u.cacheWriteTokens;
            turn.tokens.output += u.outputTokens;
            turn.calls += 1;
            turn.costCny += priced.cost;
            if (priced.estimated) turn.estimated = true;
          }
          totals.uncachedInput += u.inputTokens;
          totals.cacheRead += u.cacheReadTokens;
          totals.cacheWrite += u.cacheWriteTokens;
          totals.output += u.outputTokens;
          costCny += priced.cost;
          calls += 1;
          if (priced.estimated) costEstimated = true;
          {
            const prices = pricesForModel(model);
            const tier = tierOf(callTime);
            const missCost = ((u.inputTokens + u.cacheWriteTokens) * prices.miss[tier]) / 1e6;
            const hitCost = (u.cacheReadTokens * prices.hit[tier]) / 1e6;
            const outCost = (u.outputTokens * prices.output[tier]) / 1e6;
            costParts.miss += missCost;
            costParts.hit += hitCost;
            costParts.out += outCost;
            costParts.total += priced.cost;
            if (tier === 'peak') costParts.peak += priced.cost;
          }

          if (turn) {
            const turnModel = modelEntry(turn.models, model, provider);
            turnModel.calls += 1;
            turnModel.tokens += u.inputTokens + u.cacheReadTokens + u.outputTokens;
            turnModel.costCny += priced.cost;
            if (priced.estimated) turnModel.estimated = true;
          }

          const sessionModel = modelEntry(sessionModels, model, provider);
          sessionModel.calls += 1;
          sessionModel.tokens += u.inputTokens + u.cacheReadTokens + u.outputTokens;
          sessionModel.costCny += priced.cost;
          if (priced.estimated) sessionModel.estimated = true;

          if (time !== null) {
            bumpDay(time, {
              tokens: u.inputTokens + u.cacheReadTokens + u.outputTokens,
              costCny: priced.cost,
              calls: 1,
            });
          }
        }
        if (time !== null) {
          firstTime = firstTime === null ? time : Math.min(firstTime, time);
          lastTime = lastTime === null ? time : Math.max(lastTime, time);
        }
        break;
      }
      case 'tool/call': {
        const name = data.name || '未知工具';
        const callId = typeof data.callId === 'string' ? data.callId : null;
        const turn = Number.isFinite(data.turn) ? ensureTurn(turns, data.turn) : null;
        toolCalls += 1;
        toolEntry(sessionTools, name).calls += 1;
        if (turn) {
          turn.toolCalls += 1;
          toolEntry(turn.tools, name).calls += 1;
          if (callId) callIndex.set(callId, { turn: turn.turn, name });
        }
        if (time !== null) bumpDay(time, { tools: 1 });
        break;
      }
      case 'tool/result': {
        const message = data.message && typeof data.message === 'object' ? data.message : {};
        const source = message.source && typeof message.source === 'object' ? message.source : {};
        const callId = typeof source.callId === 'string' ? source.callId : null;
        let isError = false;
        if (Array.isArray(message.content)) {
          for (const block of message.content) {
            if (block && block.type === 'tool-result' && block.isError === true) isError = true;
          }
        }
        if (!isError) break;
        toolErrors += 1;
        const ref = callId ? callIndex.get(callId) : null;
        if (ref) {
          const turn = ensureTurn(turns, ref.turn);
          turn.toolErrors += 1;
          const entry = toolEntry(turn.tools, ref.name);
          entry.errors += 1;
          const sessionEntry = toolEntry(sessionTools, ref.name);
          sessionEntry.errors += 1;
        }
        break;
      }
      case 'model/retry':
      case 'llm/retry': {
        const turn = ensureTurn(turns, data.turn);
        turn.retries += 1;
        break;
      }
      default:
        break;
    }
  }

  const turnList = [...turns.values()]
    .sort((a, b) => a.turn - b.turn)
    .map((turn) => {
      const tokens = turn.tokens;
      tokens.total = tokens.uncachedInput + tokens.cacheRead + tokens.cacheWrite + tokens.output;
      const prompt = turn.promptParts.join('\n\n');
      const response = turn.responseText;
      const durationMs =
        Number.isFinite(turn.startTime) && Number.isFinite(turn.endTime) && turn.endTime >= turn.startTime
          ? turn.endTime - turn.startTime
          : null;
      const tools = [...turn.tools.values()].sort((a, b) => b.calls - a.calls || a.name.localeCompare(b.name));
      const models = [...turn.models.values()].sort((a, b) => b.calls - a.calls);
      const result = {
        turn: turn.turn,
        startTime: isoOrNull(turn.startTime),
        endTime: isoOrNull(turn.endTime),
        durationMs,
        steps: turn.steps.size,
        toolCalls: turn.toolCalls,
        toolErrors: turn.toolErrors,
        retries: turn.retries,
        reason: turn.reason,
        tokens,
        costCny: turn.costCny,
        estimated: turn.estimated,
        models: models.map((m) => ({ model: m.model, provider: m.provider, calls: m.calls, tokens: m.tokens })),
        tools,
        calls: turn.calls,
      };
      if (keepTurns) {
        result.prompt = clip(cleanText(prompt), TEXT_LIMIT_FULL);
        result.response = clip(cleanText(response), TEXT_LIMIT_FULL);
      }
      return result;
    });

  totals.total = totals.uncachedInput + totals.cacheRead + totals.cacheWrite + totals.output;

  const daily = [...days.values()].sort((a, b) => a.date.localeCompare(b.date));
  const models = [...sessionModels.values()].sort((a, b) => b.tokens - a.tokens || b.calls - a.calls);
  const tools = [...sessionTools.values()].sort((a, b) => b.calls - a.calls || a.name.localeCompare(b.name));

  return {
    ok: true,
    file,
    keepTurns,
    title,
    meta,
    firstTime,
    lastTime,
    totals,
    costParts,
    costCny,
    costEstimated,
    calls,
    toolCalls,
    toolErrors,
    turnCount: turnList.length,
    stepCount,
    turns: turnList,
    models,
    tools,
    daily,
    badLines,
    truncated,
  };
}

/** 把解析结果压成可缓存的摘要（不含逐轮文本）。 */
export function logSummaryOf(parsed) {
  if (!parsed) return null;
  return {
    source: 'log',
    firstTime: parsed.firstTime,
    lastTime: parsed.lastTime,
    tokens: parsed.totals,
    costParts: parsed.costParts,
    costCny: parsed.costCny,
    costEstimated: parsed.costEstimated,
    calls: parsed.calls,
    toolCalls: parsed.toolCalls,
    toolErrors: parsed.toolErrors,
    turnCount: parsed.turnCount,
    stepCount: parsed.stepCount,
    models: parsed.models,
    tools: parsed.tools,
    daily: parsed.daily,
    cwd: parsed.meta?.cwd ?? null,
    createdAt: parsed.meta?.createdAt ?? null,
    preset: parsed.meta?.preset ?? null,
    title: parsed.title ?? null,
    badLines: parsed.badLines,
    truncated: parsed.truncated === true,
  };
}

/* ------------------------------------------------------------------ */
/* 并发工具                                                            */
/* ------------------------------------------------------------------ */

/** 并发受限的 map。 */
export async function mapPool(items, concurrency, fn, onProgress) {
  const list = Array.isArray(items) ? items : [];
  const results = new Array(list.length);
  if (list.length === 0) return results;
  const limit = Math.max(1, Math.min(int(concurrency) || 1, list.length));
  let next = 0;
  let done = 0;
  async function worker() {
    for (;;) {
      const index = next;
      next += 1;
      if (index >= list.length) return;
      results[index] = await fn(list[index], index);
      done += 1;
      if (onProgress) onProgress(done, list.length);
    }
  }
  await Promise.all(Array.from({ length: limit }, () => worker()));
  return results;
}

export { MAX_DAILY_DAYS };
