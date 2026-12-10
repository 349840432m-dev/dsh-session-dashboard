/**
 * 计价：DeepSeek 官方价目表 + 峰谷判定（人民币 / 每百万 tokens）。
 *
 * 与 dsh-session-stats 的计价口径保持一致：
 *   deepseek-flash       缓存命中 0.02/0.04   未命中 1/2      输出 4/8      （空闲/高峰）
 *   deepseek-v4-pro      缓存命中 0.15/0.30   未命中 4.5/9    输出 13.5/27  （空闲/高峰）
 * 高峰 = 北京时间周一至周五 09:00–12:00、14:00–18:00；其余时间半价。
 * 缓存写入按未命中价计；未知模型按 deepseek-flash 估算并标记 estimated。
 *
 * 本模块是纯函数，不碰 IO。
 */

export const PRICING_SOURCE_URL = 'https://api-docs.deepseek.com/zh-cn/quick_start/pricing';
export const PRICING_SNAPSHOT_DATE = '2026-11-03';
export const DEFAULT_MODEL = 'deepseek-flash';

export const PRICING_TABLE = Object.freeze({
  'deepseek-flash': Object.freeze({
    hit: Object.freeze({ peak: 0.04, offPeak: 0.02 }),
    miss: Object.freeze({ peak: 2, offPeak: 1 }),
    output: Object.freeze({ peak: 8, offPeak: 4 }),
  }),
  'deepseek-v4-pro': Object.freeze({
    hit: Object.freeze({ peak: 0.3, offPeak: 0.15 }),
    miss: Object.freeze({ peak: 9, offPeak: 4.5 }),
    output: Object.freeze({ peak: 27, offPeak: 13.5 }),
  }),
});

const PEAK_WINDOWS = Object.freeze([
  Object.freeze([9, 12]),
  Object.freeze([14, 18]),
]);

const HOUR_MS = 3600 * 1000;
const DAY_MS = 24 * HOUR_MS;
const SHANGHAI_OFFSET_MS = 8 * HOUR_MS;

/** 北京时间「日序号」。 */
function shanghaiDayIndex(ms) {
  return Math.floor((ms + SHANGHAI_OFFSET_MS) / DAY_MS);
}

/** 是否高峰时段。 */
export function isPeakTime(ms) {
  if (!Number.isFinite(ms)) return false;
  const local = ms + SHANGHAI_OFFSET_MS;
  const hour = ((Math.floor(local / HOUR_MS) % 24) + 24) % 24;
  // 1970-01-01 是周四：0=周日、1=周一 … 6=周六
  const weekday = (((shanghaiDayIndex(ms) + 4) % 7) + 7) % 7;
  if (weekday === 0 || weekday === 6) return false;
  return PEAK_WINDOWS.some(([from, to]) => hour >= from && hour < to);
}

/** 'peak' | 'offPeak' */
export function tierOf(ms) {
  return isPeakTime(ms) ? 'peak' : 'offPeak';
}

/** 未知模型回退到 deepseek-flash 计价。 */
export function resolvePricing(model) {
  const name = typeof model === 'string' && model ? model : DEFAULT_MODEL;
  const known = Object.prototype.hasOwnProperty.call(PRICING_TABLE, name);
  return { model: name, pricedAs: known ? name : DEFAULT_MODEL, estimated: !known };
}

export function pricesForModel(model) {
  return PRICING_TABLE[resolvePricing(model).pricedAs];
}

/**
 * 单次模型调用的成本（CNY）。
 * @param {{inputTokens?:number, cacheReadTokens?:number, cacheWriteTokens?:number, outputTokens?:number}} usage
 * @param {string|null} model
 * @param {number} timeMs 调用发生时间
 * @returns {{cost:number, estimated:boolean}}
 */
export function callCost(usage, model, timeMs) {
  const u = usage && typeof usage === 'object' ? usage : {};
  const input = Number.isFinite(u.inputTokens) ? Math.max(0, u.inputTokens) : 0;
  const cacheRead = Number.isFinite(u.cacheReadTokens) ? Math.max(0, u.cacheReadTokens) : 0;
  const cacheWrite = Number.isFinite(u.cacheWriteTokens) ? Math.max(0, u.cacheWriteTokens) : 0;
  const output = Number.isFinite(u.outputTokens) ? Math.max(0, u.outputTokens) : 0;
  const resolved = resolvePricing(model);
  const prices = PRICING_TABLE[resolved.pricedAs];
  const tier = tierOf(timeMs);
  const cost =
    ((input + cacheWrite) * prices.miss[tier]) / 1e6 +
    (cacheRead * prices.hit[tier]) / 1e6 +
    (output * prices.output[tier]) / 1e6;
  return { cost, estimated: resolved.estimated };
}

const pad2 = (n) => String(n).padStart(2, '0');

/** epoch ms → 北京时间 ISO 字符串（+08:00）。 */
export function isoLocal(ms) {
  if (!Number.isFinite(ms)) return null;
  const d = new Date(ms + SHANGHAI_OFFSET_MS);
  return (
    `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}` +
    `T${pad2(d.getUTCHours())}:${pad2(d.getUTCMinutes())}:${pad2(d.getUTCSeconds())}+08:00`
  );
}

/** epoch ms → 北京日期 'YYYY-MM-DD'。 */
export function localDateKey(ms) {
  if (!Number.isFinite(ms)) return null;
  const d = new Date(ms + SHANGHAI_OFFSET_MS);
  return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
}

/** 金额舍入：≥¥0.01 保留 2 位，<¥0.01 保留 4 位。 */
export function roundCny(value) {
  if (!Number.isFinite(value)) return 0;
  if (value === 0) return 0;
  const abs = Math.abs(value);
  const digits = abs >= 0.01 ? 2 : 4;
  return Number(value.toFixed(digits));
}

/** 比率保留 4 位。 */
export function roundRatio(value) {
  if (!Number.isFinite(value)) return null;
  return Number(value.toFixed(4));
}

/** 日期 key（'YYYY-MM-DD'，北京时间）→ 当日 00:00 的 epoch ms。 */
export function dateKeyToMs(key) {
  if (typeof key !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const ms = Date.parse(`${key}T00:00:00+08:00`);
  return Number.isFinite(ms) ? ms : null;
}
