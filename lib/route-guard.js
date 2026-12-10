/**
 * DSH webServer 前缀路由的准入守卫 —— 唯一源。
 *
 * `ctx.webServer.register({ kind: 'prefix' })` 挂的路由**不经过** DSH 的
 * Host / Origin 准入，等于给本机任意进程和一个恶意网页开了口子。因此每个
 * 前缀路由必须在 handler 入口显式询问一次 connection。
 *
 * connection 不可用时返回 403（失败关闭）：宁可路由不可用，也不给未授权入口。
 *
 * 用法：
 *   export const inject = ['webServer', 'connection'];
 *   const trust = createRouteGuard(ctx.connection);          // 即时值
 *   const trust = createRouteGuard(() => service('connection')); // 延迟获取
 *   const handler = createYourRouter(engine, { trust });
 *
 * 各插件 lib/route-guard.js 是本文件的副本，由 `node sync-shared.mjs` 同步，
 * `node verify-all.mjs` 会拒绝任何漂移。
 */
export function createRouteGuard(source) {
  const resolve = typeof source === 'function' ? source : () => source;
  return function guard(req) {
    const connection = resolve();
    if (!connection || typeof connection.requestRejection !== 'function') return 403;
    return connection.requestRejection({ headers: req?.headers ?? {} });
  };
}

/**
 * 在路由 handler 里套用守卫：被拒（含「没配守卫」）时直接写响应并返回 true。
 *
 * 没配守卫也按 403 拒绝，是刻意的失败关闭：漏接守卫应当立刻表现为功能不可用，
 * 而不是安静地留下一个裸路由。
 *
 * @param {(req: object) => number} trust createRouteGuard 的产物
 * @param {{ writeHead: Function, end: Function }} res
 */
export function applyGuard(trust, req, res) {
  let rejection;
  if (typeof trust !== 'function') {
    rejection = 403;
  } else {
    try {
      rejection = trust(req);
    } catch {
      rejection = 403;
    }
  }
  if (rejection === null || rejection === undefined || rejection === 0) return false;
  const status = Number.isInteger(rejection) && rejection >= 400 && rejection <= 599 ? rejection : 403;
  const body = JSON.stringify({ ok: false, error: 'forbidden' });
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  });
  res.end(body);
  return true;
}
