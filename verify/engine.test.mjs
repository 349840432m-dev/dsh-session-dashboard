/**
 * 引擎测试：直接跑真实 ~/.dsh 数据，验证总览/明细/缓存的基本契约。
 * 没有本机会话数据时跳过（exit 0）。
 */

import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { DashboardEngine } from '../lib/engine/index.js';
import { sessionKey } from '../lib/engine/scan.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const dataRoot = process.env.DSH_HOME || path.join(process.env.HOME || '', '.dsh');

const engine = new DashboardEngine({
  dataRoot,
  cacheDir: path.join(ROOT, 'data'),
  version: 'verify',
});

const t0 = Date.now();
const overview = await engine.overview({ rangeDays: 30 });
const firstMs = Date.now() - t0;

if (!overview || overview.totals.sessions === 0) {
  console.log('[engine.test] SKIP: 本机没有会话投影数据');
  engine.dispose();
  process.exit(0);
}

assert.equal(overview.ok, true);
assert.ok(overview.totals.sessions > 0, 'sessions > 0');
assert.ok(overview.sessions.length === overview.totals.sessions, 'session list length matches total');
assert.ok(overview.totals.tokens.total > 0, 'tokens total > 0');
assert.ok(Array.isArray(overview.models) && overview.models.length > 0, 'models present');
assert.ok(Array.isArray(overview.daily) && overview.daily.length === 30, 'daily has 30 points');
assert.ok(overview.daily.every((d) => typeof d.date === 'string' && Number.isFinite(d.tokens)), 'daily point shape');
assert.ok(overview.coverage.withLogs > 0, 'some sessions have logs');
assert.ok(overview.pricing.source.startsWith('https://api-docs.deepseek.com'), 'pricing source');

const sorted = overview.sessions.every((s, i, arr) => i === 0 || (arr[i - 1].lastActiveAt || 0) >= (s.lastActiveAt || 0));
assert.ok(sorted, 'sessions sorted by lastActiveAt desc');

const tokenSum = overview.sessions.reduce((sum, s) => sum + (s.tokens?.total || 0), 0);
assert.equal(overview.totals.tokens.total, tokenSum, 'totals.tokens equals per-session sum');

const withLog = overview.sessions.find((s) => s.hasLog && s.turns > 0);
assert.ok(withLog, 'found a session with log and turns');
const detail = await engine.detail(withLog.id);
assert.equal(detail.ok, true);
assert.equal(detail.source, 'log');
assert.ok(detail.turns.length > 0, 'detail turns > 0');
assert.ok(detail.turns.some((turn) => typeof turn.prompt === 'string' && turn.prompt.length > 0), 'at least one prompt parsed');
assert.equal(detail.session.id, withLog.id);

const missing = await engine.detail('session-00000000-0000-0000-0000-000000000000');
assert.equal(missing.ok, false);
assert.equal(missing.status, 404);

const status = engine.status();
assert.ok(status.logSummaries > 0);
assert.equal(status.progress.phase, 'ready');

// 第二次调用应命中缓存，明显更快
const t1 = Date.now();
await engine.overview({ rangeDays: 7 });
const secondMs = Date.now() - t1;
assert.ok(secondMs < firstMs, `warm overview should be faster (${secondMs}ms < ${firstMs}ms)`);

assert.equal(sessionKey('session-abc'), 'abc');
assert.equal(sessionKey('orchestrator-deadbeef'), 'orchestrator-deadbeef');

engine.dispose();
console.log(`[engine.test] PASS (${overview.totals.sessions} sessions, ${overview.totals.turns} turns, first ${firstMs}ms / warm ${secondMs}ms)`);
