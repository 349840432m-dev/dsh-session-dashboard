/**
 * 路由测试：用 mock req/res 直接调用 Host 路由处理器，验证状态码与 JSON 形状。
 */

import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { DashboardEngine } from '../lib/engine/index.js';
import { createDashboardRouter } from '../lib/engine/routes.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const dataRoot = process.env.DSH_HOME || path.join(process.env.HOME || '', '.dsh');

const engine = new DashboardEngine({ dataRoot, cacheDir: path.join(ROOT, 'data'), version: 'verify' });
const handler = createDashboardRouter(engine, { trust: () => 0 });

function mockReq(method, url) {
  return { method, url };
}

function mockRes() {
  return {
    status: 0,
    headers: {},
    body: '',
    writeHead(status, headers) {
      this.status = status;
      this.headers = headers || {};
    },
    end(text) {
      this.body = text || '';
    },
  };
}

async function call(method, url) {
  const req = mockReq(method, url);
  const res = mockRes();
  await handler(req, res);
  let json = null;
  try {
    json = JSON.parse(res.body);
  } catch {
    json = null;
  }
  return { status: res.status, headers: res.headers, json };
}

const health = await call('GET', '/session-dashboard-api/health');
assert.equal(health.status, 200);
assert.equal(health.json.ok, true);
assert.match(health.headers['content-type'], /application\/json/);

const overview = await call('GET', '/session-dashboard-api/overview?range=7');
assert.equal(overview.status, 200);
assert.equal(overview.json.ok, true);
assert.equal(overview.json.range.days, 7);
assert.ok(overview.json.sessions.length > 0);

const session = overview.json.sessions.find((s) => s.hasLog) || overview.json.sessions[0];
const detail = await call('GET', `/session-dashboard-api/session/${encodeURIComponent(session.id)}`);
assert.equal(detail.status, 200);
assert.equal(detail.json.ok, true);
assert.equal(detail.json.session.id, session.id);

const missing = await call('GET', '/session-dashboard-api/session/session-does-not-exist');
assert.equal(missing.status, 404);
assert.equal(missing.json.ok, false);

const unknown = await call('GET', '/session-dashboard-api/nope');
assert.equal(unknown.status, 404);

const post = await call('POST', '/session-dashboard-api/overview');
assert.equal(post.status, 405);

const empty = await call('GET', '/session-dashboard-api/session/');
assert.equal(empty.status, 400);

// 准入守卫：前缀路由不经过 DSH 的 Host/Origin 准入，必须由守卫拦下
async function callWith(h, method, url) {
  const req = mockReq(method, url);
  const res = mockRes();
  await h(req, res);
  let json = null;
  try {
    json = JSON.parse(res.body);
  } catch {
    json = null;
  }
  return { status: res.status, json };
}

const denied = await callWith(
  createDashboardRouter(engine, { trust: () => 403 }),
  'GET',
  '/session-dashboard-api/overview'
);
assert.equal(denied.status, 403, '准入拒绝时应 403');
assert.equal(denied.json.ok, false);

const unauthenticated = await callWith(
  createDashboardRouter(engine, { trust: () => 401 }),
  'GET',
  '/session-dashboard-api/overview'
);
assert.equal(unauthenticated.status, 401, '守卫给出的状态码应原样透传');

const thrown = await callWith(
  createDashboardRouter(engine, {
    trust: () => {
      throw new Error('boom');
    },
  }),
  'GET',
  '/session-dashboard-api/health'
);
assert.equal(thrown.status, 403, '守卫抛错应按失败关闭');

const noGuard = await callWith(
  createDashboardRouter(engine, {}),
  'GET',
  '/session-dashboard-api/health'
);
assert.equal(noGuard.status, 403, '没配守卫也必须拒绝（失败关闭）');

engine.dispose();
console.log('[routes.test] PASS');
