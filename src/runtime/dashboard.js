/*
 * dsh-session-dashboard · 浏览器半边运行时
 *
 * 由 build.mjs 拼进 lib/client.js：运行时可访问 React、CSS 与 API_BASE。
 * 职责：
 *   1. 侧栏入口「会话仪表盘」+ 主面板（全部会话总览、会话明细）
 *   2. 会话内 `conversation.view` 的「仪表盘」标签（当前会话专用）
 *   3. 只读 GET /session-dashboard-api/*，不写 DOM、不碰宿主存储
 */

const PANEL_ID = 'session-dashboard';
const VIEW_ID = 'session-dashboard-view';
const STYLE_ID = 'dsh-session-dashboard-style';
const API_BASE = '/session-dashboard-api';
const LOCALE_NS = 'session-dashboard';

/* ------------------------------------------------------------------ */
/* 文案                                                               */
/* ------------------------------------------------------------------ */

const DICT = {
  zh: {
    panelLabel: '会话仪表盘',
    viewLabel: '仪表盘',
    eyebrow: 'LOCAL ANALYTICS',
    title: '会话仪表盘',
    subtitle: '对 DSH 上任意会话与对话的本地只读视图：总量、时间线、逐轮对话、模型与工具构成。',
    viewTitle: '本会话仪表盘',
    viewSubtitle: '当前对话的实时指标；数据来自本机会话日志与投影缓存。',
    rangeLabel: '每日范围',
    today: '今日',
    heroSessions: '{n} 个会话',
    heroWorkspaces: '{n} 个工作区',
    heroActive: '24h 活跃 {n}',
    avgCost: '≈ {v} / 会话',
    tokenComposition: 'Token 构成',
    cacheHit: '缓存命中',
    peakDay: '峰值 {v} / 日',
    peak: '单日峰值',
    totalTurns: '累计轮次',
    errorsLabel: '失败',
    modelsCountLabel: '模型数',
    avgLabel: '均值',
    activityTotal: '合计 {v} 轮',
    modelsCount: '{n} 个模型',
    toolsTotal: '合计 {v} 次',
    errorsCount: '{n} 错误',
    openHint: '查看逐轮明细',
    sessionReport: 'SESSION REPORT',
    rangeAll: '全部',
    range7: '近 7 天',
    range30: '近 30 天',
    refresh: '刷新',
    refreshing: '刷新中',
    updated: '更新于 {time}',
    loadingTitle: '正在汇总本机会话…',
    loadingText: '首次打开需要解析会话日志，通常几秒内完成。',
    loadErrorTitle: '加载失败',
    retry: '重试',
    kpiSessions: '会话',
    kpiSessionsFoot: '近 24 小时 {n} 个活跃',
    kpiTurns: '对话轮次',
    kpiTurnsFoot: '{n} 个步骤',
    kpiTokens: 'Token 总量',
    kpiTokensFoot: '缓存命中 {p}% · 输出 {c}',
    kpiTokensTitle: '未命中 {a} · 缓存命中 {b} · 输出 {c}',
    toolErrorsShort: '· {n} 错误',
    kpiCost: '估算成本',
    kpiCostFoot: '按官方价目表·峰谷计价',
    kpiTools: '工具调用',
    kpiToolsFoot: '{n} 次失败',
    chartActivity: '对话活动',
    chartActivityNote: '近 {n} 天 · 轮次',
    chartTokens: 'Token 消耗',
    chartTokensNote: '缓存命中占比 {p}%',
    chartModels: '模型构成',
    chartModelsNote: '按 Token',
    chartTools: '工具使用 Top',
    chartToolsNote: '按调用次数',
    sessionsTitle: '全部会话',
    sessionsNote: '{n} 个会话 · 点击查看逐轮明细',
    searchPlaceholder: '搜索标题、工作区、模型…',
    colSession: '会话',
    colModel: '模型',
    colTurns: '轮次',
    colTokens: 'Token',
    colCost: '成本',
    colTools: '工具',
    colActive: '最近活跃',
    sortHint: '点击表头排序',
    tableEmpty: '没有匹配的会话',
    tableEmptyHint: '换个关键词，或把范围切到「全部」。',
    showing: '显示 {a} / {b} 个会话',
    loadMore: '加载更多',
    back: '返回总览',
    openInSession: '在会话中打开',
    detailTurns: '轮次',
    detailSteps: '步骤',
    detailTokens: 'Token',
    detailCost: '成本',
    detailTools: '工具调用',
    detailDuration: '模型+工具耗时',
    detailTimeline: '逐轮对话',
    detailTimelineNote: '共 {n} 轮 · 点击「展开」看全文',
    detailMeta: '会话信息',
    detailModelNote: '按 Token',
    metaWorkspace: '工作区',
    metaPath: '路径',
    metaPreset: 'Agent 预设',
    metaCreated: '创建时间',
    metaLastActive: '最近活跃',
    metaSource: '数据来源',
    metaLogFile: '日志文件',
    sourceLog: '会话日志 + 投影缓存',
    sourceProjection: '仅投影缓存（无日志）',
    outlineNote: '该会话没有可解析的日志，以下轮次来自投影缓存的摘要（无逐轮 token/耗时）。',
    logNote: '逐轮 token、工具与耗时来自会话日志；总量以投影缓存为准。',
    autoTurn: '（自动轮次：goal / 定时续跑，无用户输入）',
    noPrompt: '（无用户输入）',
    noResponse: '（本轮无文本回复）',
    roleUser: '用户',
    roleAssistant: '助手',
    roleSystem: '系统',
    expand: '展开',
    collapse: '收起',
    statusRunning: '进行中',
    statusIdle: '空闲',
    statusArchived: '已归档',
    tokensIn: '未命中输入',
    tokensCache: '缓存命中',
    tokensOut: '输出',
    tokensWrite: '缓存写入',
    unknownModel: '未知模型',
    noTurns: '还没有对话轮次',
    noTurnsHint: '开始对话后，这里会出现逐轮时间线。',
    viewEmpty: '没有可展示的会话',
    viewEmptyHint: '请从左侧会话列表打开一个会话。',
    turnsShown: '已显示 {a} / {b} 轮',
    toolErrors: '{n} 错误',
    costEstimate: '估算',
    chartEmpty: '暂无数据',
    total: '合计',
    perSession: '平均 {v} / 会话',
    justNow: '刚刚',
    engineStale: '宿主引擎暂未返回逐轮数据（可能仍在运行安装时的旧模块）。重启一次 DSH Desktop 并刷新页面后，成本与时间线会恢复完整。',
  },
  en: {
    panelLabel: 'Session dashboard',
    viewLabel: 'Dashboard',
    eyebrow: 'LOCAL ANALYTICS',
    title: 'Session dashboard',
    subtitle: 'A local, read-only view of every DSH session and conversation: totals, timeline, per-turn detail, models and tools.',
    viewTitle: 'This conversation',
    viewSubtitle: 'Live metrics for the current conversation, derived from local session logs and projections.',
    rangeLabel: 'Daily range',
    today: 'Today',
    heroSessions: '{n} sessions',
    heroWorkspaces: '{n} workspaces',
    heroActive: '{n} active in 24h',
    avgCost: '≈ {v} / session',
    tokenComposition: 'Token mix',
    cacheHit: 'cache hit',
    peakDay: 'peak {v} / day',
    peak: 'Peak day',
    totalTurns: 'Total turns',
    errorsLabel: 'Errors',
    modelsCountLabel: 'Models',
    avgLabel: 'avg',
    activityTotal: '{v} turns total',
    modelsCount: '{n} models',
    toolsTotal: '{v} calls total',
    errorsCount: '{n} errors',
    openHint: 'Open turn detail',
    sessionReport: 'SESSION REPORT',
    rangeAll: 'All',
    range7: '7 days',
    range30: '30 days',
    refresh: 'Refresh',
    refreshing: 'Refreshing',
    updated: 'Updated {time}',
    loadingTitle: 'Aggregating local sessions…',
    loadingText: 'The first open parses session logs; this usually takes a few seconds.',
    loadErrorTitle: 'Failed to load',
    retry: 'Retry',
    kpiSessions: 'Sessions',
    kpiSessionsFoot: '{n} active in 24h',
    kpiTurns: 'Turns',
    kpiTurnsFoot: '{n} steps',
    kpiTokens: 'Tokens',
    kpiTokensFoot: 'cached {p}% · out {c}',
    kpiTokensTitle: 'uncached {a} · cache {b} · out {c}',
    toolErrorsShort: '· {n} err',
    kpiCost: 'Estimated cost',
    kpiCostFoot: 'Official pricing · peak/off-peak',
    kpiTools: 'Tool calls',
    kpiToolsFoot: '{n} failures',
    chartActivity: 'Conversation activity',
    chartActivityNote: 'Last {n} days · turns',
    chartTokens: 'Token usage',
    chartTokensNote: '{p}% cache reads',
    chartModels: 'Model mix',
    chartModelsNote: 'by tokens',
    chartTools: 'Top tools',
    chartToolsNote: 'by calls',
    sessionsTitle: 'All sessions',
    sessionsNote: '{n} sessions · click a row for turns',
    searchPlaceholder: 'Search title, workspace, model…',
    colSession: 'Session',
    colModel: 'Model',
    colTurns: 'Turns',
    colTokens: 'Tokens',
    colCost: 'Cost',
    colTools: 'Tools',
    colActive: 'Active',
    sortHint: 'Click a header to sort',
    tableEmpty: 'No matching sessions',
    tableEmptyHint: 'Try another keyword, or switch the range to All.',
    showing: 'Showing {a} / {b} sessions',
    loadMore: 'Load more',
    back: 'Back to overview',
    openInSession: 'Open session',
    detailTurns: 'Turns',
    detailSteps: 'Steps',
    detailTokens: 'Tokens',
    detailCost: 'Cost',
    detailTools: 'Tool calls',
    detailDuration: 'Model + tool time',
    detailTimeline: 'Turn timeline',
    detailTimelineNote: '{n} turns · expand for full text',
    detailMeta: 'Session info',
    detailModelNote: 'by tokens',
    metaWorkspace: 'Workspace',
    metaPath: 'Path',
    metaPreset: 'Agent preset',
    metaCreated: 'Created',
    metaLastActive: 'Last active',
    metaSource: 'Data source',
    metaLogFile: 'Log file',
    sourceLog: 'Session log + projection',
    sourceProjection: 'Projection only (no log)',
    outlineNote: 'No parsable log for this session; turns below come from the projection summary (no per-turn tokens or timing).',
    logNote: 'Per-turn tokens, tools and timing come from the session log; totals use the projection cache.',
    autoTurn: '(automatic turn: goal / timer, no user input)',
    noPrompt: '(no user input)',
    noResponse: '(no text reply in this turn)',
    roleUser: 'you',
    roleAssistant: 'assistant',
    roleSystem: 'system',
    expand: 'Expand',
    collapse: 'Collapse',
    statusRunning: 'Running',
    statusIdle: 'Idle',
    statusArchived: 'Archived',
    tokensIn: 'uncached input',
    tokensCache: 'cache read',
    tokensOut: 'output',
    tokensWrite: 'cache write',
    unknownModel: 'unknown model',
    noTurns: 'No turns yet',
    noTurnsHint: 'The timeline appears after the conversation starts.',
    viewEmpty: 'No session to show',
    viewEmptyHint: 'Open a session from the left to see its dashboard.',
    turnsShown: 'Showing {a} / {b} turns',
    toolErrors: '{n} errors',
    costEstimate: 'estimated',
    chartEmpty: 'No data yet',
    total: 'total',
    perSession: '{v} avg / session',
    justNow: 'now',
    engineStale: 'The Host engine has not returned per-turn data (it may still be running the module generation from installation). Restart DSH Desktop once and refresh this page to restore cost and timelines.',
  },
};

function interpolate(template, vars) {
  if (!vars) return template;
  return String(template).replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match
  );
}

/* ------------------------------------------------------------------ */
/* 图标                                                               */
/* ------------------------------------------------------------------ */

function IconDashboard(props) {
  const size = (props && props.size) || 18;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.6,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('rect', { x: 3.2, y: 3.2, width: 7.2, height: 7.2, rx: 1.6 }),
    React.createElement('rect', { x: 13.6, y: 3.2, width: 7.2, height: 4.4, rx: 1.6 }),
    React.createElement('rect', { x: 3.2, y: 13.6, width: 7.2, height: 7.2, rx: 1.6 }),
    React.createElement('rect', { x: 13.6, y: 10.8, width: 7.2, height: 10, rx: 1.6 })
  );
}

function IconRefresh(props) {
  const size = (props && props.size) || 14;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.8,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('path', { d: 'M20 11a8 8 0 1 0-2.3 6.4' }),
    React.createElement('path', { d: 'M20 4v7h-7' })
  );
}

function IconBack(props) {
  const size = (props && props.size) || 14;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.8,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('path', { d: 'M15 5l-7 7 7 7' })
  );
}

function IconSearch(props) {
  const size = (props && props.size) || 14;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.8,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('circle', { cx: 11, cy: 11, r: 6.4 }),
    React.createElement('path', { d: 'M16 16l4.2 4.2' })
  );
}

function IconOpen(props) {
  const size = (props && props.size) || 14;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.7,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('path', { d: 'M14 4h6v6' }),
    React.createElement('path', { d: 'M20 4l-9 9' }),
    React.createElement('path', { d: 'M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5' })
  );
}

function IconChevron(props) {
  const size = (props && props.size) || 14;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.8,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('path', { d: 'M9 5l7 7-7 7' })
  );
}

function IconChat(props) {
  const size = (props && props.size) || 15;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.6,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('path', { d: 'M20 11.4a7.4 7.4 0 0 1-7.4 7.4H8.6L4 22v-4.2A7.4 7.4 0 0 1 12 4a7.4 7.4 0 0 1 8 7.4Z' }),
    React.createElement('path', { d: 'M8.5 11.5h7M8.5 8.5h4.5' })
  );
}

function IconTurns(props) {
  const size = (props && props.size) || 15;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.6,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('path', { d: 'M4 7h13a3 3 0 0 1 0 6h-2' }),
    React.createElement('path', { d: 'M17 17H7a3 3 0 0 1 0-6h2' }),
    React.createElement('path', { d: 'M7 4l3 3-3 3' }),
    React.createElement('path', { d: 'M17 14l-3 3 3 3' })
  );
}

function IconCoin(props) {
  const size = (props && props.size) || 15;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.6,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('circle', { cx: 12, cy: 12, r: 8 }),
    React.createElement('path', { d: 'M9 10.4h6M9 13.6h6M12 8v8' })
  );
}

function IconWrench(props) {
  const size = (props && props.size) || 15;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.6,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('path', { d: 'M14.5 6.2a4 4 0 0 0 5.3 5.3L10.8 20a2.2 2.2 0 0 1-3.1-3.1L16.6 8' }),
    React.createElement('path', { d: 'M14.5 6.2 17 3.7M19.8 11.5 22.3 9' })
  );
}

function IconEmpty(props) {
  const size = (props && props.size) || 18;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.5,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('path', { d: 'M4 19h16' }),
    React.createElement('path', { d: 'M7 19V9' }),
    React.createElement('path', { d: 'M12 19V5' }),
    React.createElement('path', { d: 'M17 19v-7' })
  );
}

function IconError(props) {
  const size = (props && props.size) || 18;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.7,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('circle', { cx: 12, cy: 12, r: 8.2 }),
    React.createElement('path', { d: 'M12 8v5' }),
    React.createElement('circle', { cx: 12, cy: 16.2, r: 0.9, fill: 'currentColor', stroke: 'none' })
  );
}

/* ------------------------------------------------------------------ */
/* 格式化                                                             */
/* ------------------------------------------------------------------ */

function asInt(value) {
  return Number.isFinite(value) ? Math.trunc(value) : 0;
}

function fmtInt(value) {
  return asInt(value).toLocaleString('en-US');
}

function fmtCompact(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '0';
  const abs = Math.abs(n);
  if (abs >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
  if (abs >= 1e4) return `${(n / 1e3).toFixed(1)}K`;
  if (abs >= 1e3) return `${(n / 1e3).toFixed(2)}K`;
  return String(Math.round(n));
}

function fmtCny(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return '¥0';
  if (n >= 1000) return `¥${(n / 1000).toFixed(2)}k`;
  if (n >= 1) return `¥${n.toFixed(2)}`;
  return `¥${n.toFixed(4)}`;
}

function fmtDuration(ms) {
  const n = Number(ms);
  if (!Number.isFinite(n) || n <= 0) return '—';
  if (n < 1000) return `${Math.round(n)}ms`;
  const sec = n / 1000;
  if (sec < 60) return `${sec < 10 ? sec.toFixed(1) : Math.round(sec)}s`;
  const min = Math.floor(sec / 60);
  const rest = Math.round(sec % 60);
  if (min < 60) return rest > 0 ? `${min}m ${rest}s` : `${min}m`;
  const hour = Math.floor(min / 60);
  const restMin = min % 60;
  return restMin > 0 ? `${hour}h ${restMin}m` : `${hour}h`;
}

function toDate(value) {
  if (!Number.isFinite(value) || value <= 0) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function fmtDateTime(value) {
  const d = toDate(value);
  if (!d) return '—';
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function fmtShortDate(value) {
  const d = toDate(value);
  if (!d) return '—';
  return `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function fmtRelative(value, t) {
  const d = toDate(value);
  if (!d) return '—';
  const diff = Date.now() - d.getTime();
  if (diff < 0) return fmtDateTime(value);
  const min = Math.floor(diff / 60000);
  if (min < 1) return t('justNow', {});
  if (min < 60) return `${min}m`;
  const hour = Math.floor(min / 60);
  if (hour < 24) return `${hour}h`;
  const day = Math.floor(hour / 24);
  if (day < 7) return `${day}d`;
  return `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function pctOf(part, total) {
  if (!Number.isFinite(part) || !Number.isFinite(total) || total <= 0) return 0;
  return (part / total) * 100;
}

/* ------------------------------------------------------------------ */
/* 数据请求                                                           */
/* ------------------------------------------------------------------ */

async function fetchJson(path, signal) {
  const response = await fetch(path, {
    signal,
    headers: { accept: 'application/json' },
    credentials: 'same-origin',
  });
  let body = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  if (!response.ok || !body || body.ok === false) {
    const message = body && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`;
    throw new Error(message);
  }
  return body;
}

function useFetch(path, refreshMs, options) {
  const opts = options || {};
  const enabled = opts.enabled !== false;
  const [state, setState] = React.useState({ data: null, error: null, loading: enabled, updatedAt: 0 });
  const [nonce, setNonce] = React.useState(0);

  React.useEffect(() => {
    if (!enabled) return undefined;
    let alive = true;
    let controller = null;

    const run = async (silent) => {
      if (controller) controller.abort();
      controller = new AbortController();
      if (!silent) {
        setState((prev) => ({ ...prev, loading: true, error: null }));
      }
      try {
        const data = await fetchJson(path, controller.signal);
        if (!alive) return;
        setState({ data, error: null, loading: false, updatedAt: Date.now() });
      } catch (error) {
        if (!alive || (error && error.name === 'AbortError')) return;
        setState((prev) => ({
          data: prev.data,
          error: error instanceof Error ? error.message : String(error),
          loading: false,
          updatedAt: prev.updatedAt,
        }));
      }
    };

    run(state.data !== null);
    const timer = refreshMs && refreshMs > 0 ? setInterval(() => run(true), refreshMs) : null;
    return () => {
      alive = false;
      if (timer) clearInterval(timer);
      if (controller) controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, refreshMs, enabled, nonce]);

  return {
    data: state.data,
    error: state.error,
    loading: state.loading,
    updatedAt: state.updatedAt,
    refresh: () => setNonce((n) => n + 1),
  };
}

function useLocaleRevision(locale) {
  const [, force] = React.useReducer((x) => x + 1, 0);
  React.useEffect(() => {
    if (!locale || typeof locale.subscribe !== 'function') return undefined;
    return locale.subscribe(() => force());
  }, [locale]);
}

/* ------------------------------------------------------------------ */
/* 通用小组件                                                         */
/* ------------------------------------------------------------------ */

function Btn(props) {
  const { children, onClick, disabled, variant, size, title, icon } = props;
  const classes = ['sd-btn'];
  if (variant === 'primary') classes.push('sd-btn--primary');
  if (variant === 'ghost') classes.push('sd-btn--ghost');
  if (size === 'sm') classes.push('sd-btn--sm');
  return React.createElement(
    'button',
    {
      type: 'button',
      className: classes.join(' '),
      onClick,
      disabled: Boolean(disabled),
      title,
    },
    icon || null,
    children
  );
}

function Card(props) {
  return React.createElement(
    'section',
    { className: props.className ? `sd-card ${props.className}` : 'sd-card' },
    props.title
      ? React.createElement(
          'div',
          { className: 'sd-card-head' },
          React.createElement('h3', { className: 'sd-card-title' }, props.title),
          props.note ? React.createElement('span', { className: 'sd-card-note' }, props.note) : null
        )
      : null,
    props.children
  );
}

function Chip(props) {
  const classes = ['sd-chip'];
  if (props.tone) classes.push(`sd-chip--${props.tone}`);
  return React.createElement('span', { className: classes.join(' '), title: props.title || props.children }, props.children);
}

function Kpi(props) {
  return React.createElement(
    'div',
    { className: 'sd-kpi', style: props.accent ? { '--sd-accent': `var(${props.accent})` } : undefined },
    React.createElement(
      'div',
      { className: 'sd-kpi-label' },
      props.icon ? React.createElement('span', { className: 'sd-ic' }, props.icon) : null,
      props.label
    ),
    React.createElement('div', { className: 'sd-kpi-value' }, props.value, props.unit ? React.createElement('small', null, props.unit) : null),
    React.createElement('div', { className: 'sd-kpi-foot', title: props.footTitle || undefined }, props.foot || null),
    props.spark ? React.createElement(Sparkline, { points: props.spark, accent: props.accent }) : null
  );
}

function Sparkline(props) {
  const points = Array.isArray(props.points) ? props.points : [];
  if (points.length === 0) return null;
  const max = Math.max(...points, 1);
  const width = 62;
  const height = 22;
  const step = points.length > 1 ? width / (points.length - 1) : width;
  const d = points
    .map((value, index) => {
      const x = index * step;
      const y = height - (Math.max(0, value) / max) * (height - 3) - 1.5;
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
  const area = `${d} L${width} ${height} L0 ${height} Z`;
  return React.createElement(
    'svg',
    { className: 'sd-kpi-spark', viewBox: `0 0 ${width} ${height}`, preserveAspectRatio: 'none', 'aria-hidden': 'true' },
    React.createElement('path', { d: area, fill: `var(${props.accent || '--dsw-alias-state-business-primary'})`, opacity: 0.35 }),
    React.createElement('path', { d, fill: 'none', stroke: `var(${props.accent || '--dsw-alias-state-business-primary'})`, strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round' })
  );
}

function EmptyState(props) {
  return React.createElement(
    'div',
    { className: 'sd-empty' },
    React.createElement('span', { className: 'sd-empty-icon' }, IconEmpty({ size: 18 })),
    React.createElement('div', { className: 'sd-empty-title' }, props.title),
    props.text ? React.createElement('div', { className: 'sd-empty-text' }, props.text) : null
  );
}

function ErrorState(props) {
  return React.createElement(
    'div',
    { className: 'sd-error' },
    React.createElement('span', { className: 'sd-error-icon' }, IconError({ size: 18 })),
    React.createElement('div', { className: 'sd-error-title' }, props.title || 'Error'),
    props.text ? React.createElement('div', { className: 'sd-error-text' }, props.text) : null,
    props.onRetry
      ? React.createElement(
          'div',
          { style: { marginTop: '6px' } },
          React.createElement(Btn, { size: 'sm', onClick: props.onRetry }, props.retryLabel || 'Retry')
        )
      : null
  );
}

function LoadingState(props) {
  return React.createElement(
    'div',
    { className: 'sd-loading', 'aria-busy': 'true' },
    React.createElement('div', { className: 'sd-skel', style: { height: '92px' } }),
    React.createElement('div', { className: 'sd-skel', style: { height: '150px' } }),
    React.createElement('div', { className: 'sd-skel', style: { height: '240px' } }),
    React.createElement('div', { className: 'sd-skel', style: { height: '34px', width: '220px' } }),
    React.createElement('div', { className: 'sd-empty-text', style: { textAlign: 'center' } }, props.text || '')
  );
}

function Segmented(props) {
  return React.createElement(
    'div',
    { className: 'sd-seg', role: 'group', 'aria-label': props.label },
    props.options.map((option) =>
      React.createElement(
        'button',
        {
          key: option.value,
          type: 'button',
          'data-on': String(option.value === props.value),
          onClick: () => props.onChange(option.value),
        },
        option.label
      )
    )
  );
}

/* ------------------------------------------------------------------ */
/* 图表                                                               */
/* ------------------------------------------------------------------ */

const SERIES = [
  '--dsw-alias-state-business-primary',
  '--dsw-alias-link',
  '--dsw-alias-state-success-primary',
  '--dsw-alias-state-warn-primary',
  '--dsw-alias-state-error-primary',
  '--dsw-alias-label-primary-bluish',
  '--dsw-alias-state-error-secondary',
  '--dsw-alias-state-idle-primary',
];

function seriesColor(index) {
  return `var(${SERIES[index % SERIES.length]})`;
}

function StatChips(props) {
  const items = Array.isArray(props.items) ? props.items : [];
  if (items.length === 0) return null;
  return React.createElement(
    'div',
    { className: 'sd-stat-chips' },
    items.map((item) =>
      React.createElement(
        'span',
        { className: 'sd-stat-chip', key: item.label, title: item.title || undefined },
        React.createElement('span', null, item.label),
        React.createElement('b', null, item.value)
      )
    )
  );
}

function BarsChart(props) {
  const daily = Array.isArray(props.daily) ? props.daily : [];
  const accessor = typeof props.accessor === 'function' ? props.accessor : (d) => d.turns;
  const formatValue = props.formatValue || fmtInt;
  if (daily.length === 0) {
    return React.createElement('div', { className: 'sd-chart-empty' }, props.emptyLabel || 'No data');
  }
  const width = 820;
  const height = 240;
  const padLeft = 38;
  const padRight = 10;
  const padTop = 12;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const values = daily.map((d) => Math.max(0, asInt(accessor(d))));
  const max = Math.max(...values, 1);
  const average = values.reduce((sum, value) => sum + value, 0) / values.length;
  const slot = plotW / daily.length;
  const barW = Math.max(4, Math.min(16, slot * 0.55));
  const avgY = padTop + plotH - (average / max) * plotH;

  return React.createElement(
    'div',
    { className: 'sd-chart sd-chart--bars' },
    React.createElement(
      'svg',
      { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': props.ariaLabel || 'bar chart', style: { display: 'block', width: '100%', height: 'auto' } },
      [0, 0.5, 1].map((ratio) =>
        React.createElement(
          'g',
          { key: `g${ratio}` },
          React.createElement('line', {
            x1: padLeft,
            x2: width - padRight,
            y1: padTop + plotH * (1 - ratio),
            y2: padTop + plotH * (1 - ratio),
            stroke: 'var(--sr-line-soft)',
            strokeWidth: 1,
            strokeDasharray: ratio === 0 ? 'none' : '2 5',
          }),
          React.createElement(
            'text',
            { x: padLeft - 8, y: padTop + plotH * (1 - ratio) + 3, textAnchor: 'end', fontFamily: 'var(--dsh-font-family-code, monospace)', fontSize: 9, fill: 'var(--sr-muted)' },
            fmtCompact(Math.round(max * ratio))
          )
        )
      ),
      React.createElement('line', {
        x1: padLeft,
        x2: width - padRight,
        y1: Number(avgY.toFixed(1)),
        y2: Number(avgY.toFixed(1)),
        stroke: 'var(--sr-orange)',
        strokeWidth: 1,
        strokeDasharray: '3 5',
        opacity: 0.55,
      }),
      daily.map((d, index) => {
        const value = values[index];
        const barH = (value / max) * plotH;
        const x = padLeft + index * slot + (slot - barW) / 2;
        const y = padTop + plotH - barH;
        const isLast = index === daily.length - 1;
        return React.createElement(
          'rect',
          {
            key: d.date,
            x: Number(x.toFixed(2)),
            y: Number(y.toFixed(2)),
            width: Number(barW.toFixed(2)),
            height: Number(Math.max(value > 0 ? 2 : 0, barH).toFixed(2)),
            fill: isLast ? 'var(--sr-orange)' : 'var(--sr-accent)',
          },
          React.createElement('title', null, `${d.date} · ${formatValue(value)}`)
        );
      }),
      daily.map((d, index) => {
        if (index % Math.max(1, Math.ceil(daily.length / 6)) !== 0 && index !== daily.length - 1) return null;
        const x = padLeft + index * slot + slot / 2;
        const labelX = index === daily.length - 1 ? Math.min(x, width - 14) : x;
        return React.createElement(
          'text',
          { key: `x${d.date}`, x: Number(labelX.toFixed(1)), y: height - 8, textAnchor: 'middle', fontFamily: 'var(--dsh-font-family-code, monospace)', fontSize: 9, fill: index === daily.length - 1 ? 'var(--sr-orange)' : 'var(--sr-muted)' },
          d.date.slice(5)
        );
      })
    )
  );
}

function smoothLine(points) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M${points[0][0]} ${points[0][1]}`;
  let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 1; i < points.length; i += 1) {
    const previous = points[i - 1];
    const current = points[i];
    const midX = ((previous[0] + current[0]) / 2).toFixed(1);
    d += ` C${midX} ${previous[1].toFixed(1)} ${midX} ${current[1].toFixed(1)} ${current[0].toFixed(1)} ${current[1].toFixed(1)}`;
  }
  return d;
}

function AreaChart(props) {
  const daily = Array.isArray(props.daily) ? props.daily : [];
  const accessor = typeof props.accessor === 'function' ? props.accessor : (d) => d.tokens;
  const formatValue = props.formatValue || fmtCompact;
  if (daily.length === 0) {
    return React.createElement('div', { className: 'sd-chart-empty' }, props.emptyLabel || 'No data');
  }
  const width = 820;
  const height = 240;
  const padLeft = 38;
  const padRight = 10;
  const padTop = 12;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const values = daily.map((d) => Math.max(0, Number(accessor(d)) || 0));
  const max = Math.max(...values, 1);
  const step = daily.length > 1 ? plotW / (daily.length - 1) : plotW;
  const points = values.map((value, index) => [padLeft + index * step, padTop + plotH - (value / max) * plotH]);
  const line = smoothLine(points);
  const area = `${line} L${(padLeft + plotW).toFixed(1)} ${padTop + plotH} L${padLeft} ${padTop + plotH} Z`;
  const peakIndex = values.indexOf(Math.max(...values));
  const lastIndex = values.length - 1;

  return React.createElement(
    'div',
    { className: 'sd-chart sd-chart--area' },
    React.createElement(
      'svg',
      { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': props.ariaLabel || 'area chart', style: { display: 'block', width: '100%', height: 'auto' } },
      [0, 0.5, 1].map((ratio) =>
        React.createElement(
          'g',
          { key: `g${ratio}` },
          React.createElement('line', {
            x1: padLeft,
            x2: width - padRight,
            y1: padTop + plotH * (1 - ratio),
            y2: padTop + plotH * (1 - ratio),
            stroke: 'var(--sr-line-soft)',
            strokeWidth: 1,
            strokeDasharray: ratio === 0 ? 'none' : '2 5',
          }),
          React.createElement(
            'text',
            { x: padLeft - 8, y: padTop + plotH * (1 - ratio) + 3, textAnchor: 'end', fontFamily: 'var(--dsh-font-family-code, monospace)', fontSize: 9, fill: 'var(--sr-muted)' },
            fmtCompact(Math.round(max * ratio))
          )
        )
      ),
      React.createElement('path', { d: area, fill: 'var(--sr-accent)', fillOpacity: 0.08 }),
      React.createElement('path', { d: line, fill: 'none', stroke: 'var(--sr-accent)', strokeWidth: 1.8, strokeLinejoin: 'round', strokeLinecap: 'round' }),
      peakIndex !== lastIndex
        ? React.createElement('circle', { cx: Number(points[peakIndex][0].toFixed(1)), cy: Number(points[peakIndex][1].toFixed(1)), r: 2.6, fill: 'var(--sr-surface)', stroke: 'var(--sr-accent)', strokeWidth: 1.4 })
        : null,
      React.createElement('circle', { cx: Number(points[lastIndex][0].toFixed(1)), cy: Number(points[lastIndex][1].toFixed(1)), r: 3.2, fill: 'var(--sr-accent)' }),
      daily.map((d, index) => {
        if (index % Math.max(1, Math.ceil(daily.length / 6)) !== 0 && index !== daily.length - 1) return null;
        const x = padLeft + index * step;
        const labelX = index === daily.length - 1 ? Math.min(x, width - 14) : x;
        return React.createElement(
          'text',
          { key: `x${d.date}`, x: Number(labelX.toFixed(1)), y: height - 8, textAnchor: 'middle', fontFamily: 'var(--dsh-font-family-code, monospace)', fontSize: 9, fill: index === daily.length - 1 ? 'var(--sr-orange)' : 'var(--sr-muted)' },
          d.date.slice(5)
        );
      })
    )
  );
}

function Donut(props) {
  const items = (Array.isArray(props.items) ? props.items : []).filter((item) => Number(item.value) > 0);
  if (items.length === 0) {
    return React.createElement('div', { className: 'sd-empty-text', style: { padding: '26px 0', textAlign: 'center' } }, props.emptyLabel || 'No data');
  }
  const total = items.reduce((sum, item) => sum + Number(item.value || 0), 0);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const gap = items.length > 1 ? 5 : 0;
  let offset = 0;

  return React.createElement(
    'div',
    { className: 'sd-donut-wrap' },
    React.createElement(
      'div',
      { className: 'sd-donut' },
      React.createElement(
        'svg',
        { viewBox: '0 0 140 140', role: 'img', 'aria-label': props.ariaLabel || 'donut chart' },
        React.createElement('circle', { cx: 70, cy: 70, r: radius, fill: 'none', stroke: 'var(--dsw-alias-bg-layer-3)', strokeWidth: 15 }),
        items.map((item, index) => {
          const value = Number(item.value || 0);
          const length = (value / total) * circumference;
          const visible = Math.max(0, length - gap);
          const circle = React.createElement(
            'circle',
            {
              key: item.key || item.label,
              cx: 70,
              cy: 70,
              r: radius,
              fill: 'none',
              stroke: item.color || seriesColor(index),
              strokeWidth: 15,
              strokeDasharray: `${visible.toFixed(2)} ${(circumference - visible).toFixed(2)}`,
              strokeDashoffset: (-offset).toFixed(2),
              strokeLinecap: 'round',
              transform: 'rotate(-90 70 70)',
            },
            React.createElement('title', null, `${item.label} · ${fmtCompact(value)} (${pctOf(value, total).toFixed(1)}%)`)
          );
          offset += length;
          return circle;
        })
      ),
      React.createElement(
        'div',
        { className: 'sd-donut-center' },
        React.createElement('div', { className: 'sd-donut-value' }, props.centerValue || fmtCompact(total)),
        React.createElement('div', { className: 'sd-donut-label' }, props.centerLabel || '')
      )
    ),
    React.createElement(
      'div',
      { className: 'sd-legend' },
      items.slice(0, props.maxLegend || 6).map((item, index) =>
        React.createElement(
          'div',
          { className: 'sd-legend-row', key: item.key || item.label },
          React.createElement('span', { className: 'sd-legend-dot', style: { background: item.color || seriesColor(index) } }),
          React.createElement('span', { className: 'sd-legend-name', title: item.label }, item.label),
          React.createElement('span', { className: 'sd-legend-share' }, `${pctOf(item.value, total).toFixed(1)}%`),
          React.createElement('span', { className: 'sd-legend-tokens' }, item.extra || fmtCompact(item.value))
        )
      )
    )
  );
}

function HBarList(props) {
  const items = Array.isArray(props.items) ? props.items : [];
  if (items.length === 0) {
    return React.createElement('div', { className: 'sd-empty-text', style: { padding: '26px 0', textAlign: 'center' } }, props.emptyLabel || 'No data');
  }
  const max = Math.max(...items.map((item) => Number(item.value) || 0), 1);
  return React.createElement(
    'div',
    { className: 'sd-bars' },
    items.slice(0, props.limit || 8).map((item, index) =>
      React.createElement(
        'div',
        { className: 'sd-bar-row', key: item.key || item.label },
        React.createElement('span', { className: 'sd-bar-rank' }, String(index + 1).padStart(2, '0')),
        React.createElement('span', { className: 'sd-bar-name', title: item.label }, item.label),
        React.createElement(
          'span',
          { className: 'sd-bar-track' },
          React.createElement('span', {
            className: 'sd-bar-fill',
            style: { width: `${Math.max(2, (Number(item.value) / max) * 100).toFixed(1)}%` },
          })
        ),
        React.createElement(
          'span',
          { className: 'sd-bar-value' },
          React.createElement('b', null, fmtCompact(item.value)),
          item.extra ? React.createElement('em', null, item.extra) : ''
        )
      )
    )
  );
}

/* ------------------------------------------------------------------ */
/* 会话表                                                             */
/* ------------------------------------------------------------------ */

const SORTS = [
  { field: 'lastActiveAt', labelKey: 'colActive' },
  { field: 'turns', labelKey: 'colTurns' },
  { field: 'tokens', labelKey: 'colTokens' },
  { field: 'costCny', labelKey: 'colCost' },
  { field: 'toolCalls', labelKey: 'colTools' },
];

function sortValue(session, field) {
  if (field === 'tokens') return session.tokens ? session.tokens.total : 0;
  return Number(session[field]) || 0;
}

function sessionMatches(session, query) {
  if (!query) return true;
  const haystack = `${session.title || ''} ${session.workspace || ''} ${session.model || ''} ${session.cwd || ''}`.toLowerCase();
  return haystack.includes(query);
}

function SessionsTable(props) {
  const { sessions, t, onSelect } = props;
  const [query, setQuery] = React.useState('');
  const [sort, setSort] = React.useState({ field: 'lastActiveAt', dir: 'desc' });
  const [limit, setLimit] = React.useState(30);

  const filtered = React.useMemo(() => {
    const lowered = query.trim().toLowerCase();
    const arr = sessions.filter((session) => sessionMatches(session, lowered));
    arr.sort((a, b) => {
      const av = sortValue(a, sort.field);
      const bv = sortValue(b, sort.field);
      return sort.dir === 'asc' ? av - bv : bv - av;
    });
    return arr;
  }, [sessions, query, sort]);

  const visible = filtered.slice(0, limit);
  const toggleSort = (field) => {
    setSort((prev) => {
      if (prev.field === field) return { field, dir: prev.dir === 'asc' ? 'desc' : 'asc' };
      return { field, dir: field === 'lastActiveAt' ? 'desc' : 'desc' };
    });
  };

  return React.createElement(
    'div',
    null,
    React.createElement(
      'div',
      { className: 'sd-toolbar' },
      React.createElement(
        'div',
        { className: 'sd-search' },
        IconSearch({ size: 13 }),
        React.createElement('input', {
          type: 'search',
          value: query,
          placeholder: t('searchPlaceholder'),
          onChange: (event) => {
            setQuery(event.target.value);
            setLimit(30);
          },
          'aria-label': t('searchPlaceholder'),
        })
      ),
      React.createElement('span', { className: 'sd-controls-note' }, t('showing', { a: visible.length, b: filtered.length }))
    ),
    React.createElement(
      'div',
      { className: 'sd-table' },
      React.createElement(
        'div',
        { className: 'sd-thead', role: 'row' },
        React.createElement(
          'span',
          { className: 'sd-th', role: 'columnheader' },
          'SESSION'
        ),
        React.createElement('span', { className: 'sd-th', role: 'columnheader' }, 'MODEL'),
        [...SORTS.slice(1), SORTS[0]].map((sortItem) =>
          React.createElement(
            'button',
            {
              key: sortItem.field,
              type: 'button',
              className: 'sd-th sd-th--r',
              role: 'columnheader',
              'data-on': String(sort.field === sortItem.field),
              onClick: () => toggleSort(sortItem.field),
              title: t('sortHint'),
            },
            ({ lastActiveAt: 'LAST', turns: 'TURNS', tokens: 'TOKENS', costCny: 'COST', toolCalls: 'TOOLS' })[sortItem.field] || sortItem.field,
            sort.field === sortItem.field ? (sort.dir === 'asc' ? ' ↑' : ' ↓') : ''
          )
        ),
        React.createElement('span', { className: 'sd-th sd-th--arrow', 'aria-hidden': 'true' }, '')
      ),
      React.createElement(
        'div',
        { className: 'sd-tbody' },
        visible.length === 0
          ? React.createElement(
              'div',
              { style: { padding: '12px' } },
              React.createElement(EmptyState, { title: t('tableEmpty'), text: t('tableEmptyHint') })
            )
          : visible.map((session) =>
              React.createElement(
                'div',
                {
                  key: session.id,
                  className: 'sd-tr',
                  role: 'button',
                  tabIndex: 0,
                  onClick: () => onSelect(session.id),
                  onKeyDown: (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      onSelect(session.id);
                    }
                  },
                },
                React.createElement(
                  'span',
                  { className: 'sd-session' },
                  React.createElement('span', { className: 'sd-status', 'data-state': session.status }),
                  React.createElement(
                    'span',
                    { className: 'sd-session-text' },
                    React.createElement('span', { className: 'sd-session-title' }, session.title || session.id),
                    React.createElement(
                      'span',
                      { className: 'sd-session-meta' },
                      React.createElement('span', { className: 'sd-ws' }, session.workspace || '—'),
                      React.createElement('span', { className: 'sd-dot-sep' }, '·'),
                      React.createElement('span', null, session.preset || '—'),
                      session.archived
                        ? React.createElement(
                            React.Fragment,
                            null,
                            React.createElement('span', { className: 'sd-dot-sep' }, '·'),
                            React.createElement('span', { className: 'sd-meta-warn' }, t('statusArchived'))
                          )
                        : null
                    )
                  )
                ),
                React.createElement(Chip, { tone: 'model', title: session.model || t('unknownModel') }, session.model || t('unknownModel')),
                React.createElement('span', { className: 'sd-num sd-num--r' }, fmtInt(session.turns)),
                React.createElement('span', { className: 'sd-num sd-num--r', title: fmtInt(session.tokens ? session.tokens.total : 0) }, fmtCompact(session.tokens ? session.tokens.total : 0)),
                React.createElement(
                  'span',
                  { className: 'sd-num sd-num--r sd-num--cost' },
                  fmtCny(session.costCny),
                  session.costEstimated ? '*' : ''
                ),
                React.createElement('span', { className: 'sd-num sd-num--r' }, fmtInt(session.toolCalls)),
                React.createElement('span', { className: 'sd-num sd-num--r sd-num--time', title: fmtDateTime(session.lastActiveAt) }, fmtRelative(session.lastActiveAt, t)),
                React.createElement('span', { className: 'sd-row-arrow', title: t('openHint') }, IconChevron({ size: 13 }))
              )
            )
      ),
      visible.length < filtered.length
        ? React.createElement(
            'div',
            { className: 'sd-table-foot' },
            React.createElement('span', null, t('showing', { a: visible.length, b: filtered.length })),
            React.createElement(Btn, { size: 'sm', onClick: () => setLimit((n) => n + 60) }, t('loadMore'))
          )
        : React.createElement(
            'div',
            { className: 'sd-table-foot' },
            React.createElement('span', null, t('showing', { a: visible.length, b: filtered.length })),
            React.createElement('span', null, t('sortHint'))
          )
    )
  );
}

/* ------------------------------------------------------------------ */
/* 总览                                                               */
/* ------------------------------------------------------------------ */

function StackedTokens(props) {
  const { tokens, t } = props;
  const parts = [
    { key: 'in', label: 'UNCACHED', value: tokens.uncachedInput || 0, color: 'var(--sr-accent)' },
    { key: 'cache', label: 'CACHE READ', value: tokens.cacheRead || 0, color: 'var(--sr-ink)' },
    { key: 'write', label: 'CACHE WRITE', value: tokens.cacheWrite || 0, color: 'var(--sr-amber)' },
    { key: 'out', label: 'OUTPUT', value: tokens.output || 0, color: 'var(--sr-orange)' },
  ].filter((part) => part.value > 0);
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  if (total <= 0) return null;

  return React.createElement(
    'div',
    { className: 'sd-stack' },
    React.createElement(
      'div',
      { className: 'sd-stack-bar', role: 'img', 'aria-label': t('tokenComposition') },
      parts.map((part) =>
        React.createElement('span', {
          key: part.key,
          className: 'sd-stack-seg',
          style: { width: `${Math.max(1.5, (part.value / total) * 100).toFixed(2)}%`, background: part.color },
          title: `${part.label} ${fmtCompact(part.value)} (${pctOf(part.value, total).toFixed(1)}%)`,
        })
      )
    ),
    React.createElement(
      'div',
      { className: 'sd-stack-legend' },
      parts.map((part) =>
        React.createElement(
          'span',
          { key: part.key, className: 'sd-stack-item', title: fmtInt(part.value) },
          React.createElement('i', { style: { background: part.color } }),
          part.label,
          React.createElement('b', null, `${pctOf(part.value, total).toFixed(1)}%`)
        )
      )
    )
  );
}

function KpiTile(props) {
  return React.createElement(
    'article',
    {
      className: `sd-tile ${props.className || ''}`.trim(),
      style: props.accent ? { '--sd-accent': `var(${props.accent})` } : undefined,
    },
    React.createElement(
      'div',
      { className: 'sd-tile-head' },
      React.createElement('span', { className: 'sd-tile-icon' }, props.icon),
      React.createElement('span', { className: 'sd-tile-label' }, props.label),
      props.badge ? React.createElement('span', { className: 'sd-tile-badge' }, props.badge) : null
    ),
    React.createElement(
      'div',
      { className: 'sd-tile-value' },
      props.value,
      props.unit ? React.createElement('small', null, props.unit) : null
    ),
    React.createElement('div', { className: 'sd-tile-foot', title: props.footTitle || undefined }, props.foot || null),
    props.children || null,
    props.spark ? React.createElement(Sparkline, { points: props.spark, accent: props.accent }) : null
  );
}

function KpiRow(props) {
  const { overview } = props;
  const totals = overview.totals || {};
  const tokens = totals.tokens || {};
  const cacheShare = pctOf(tokens.cacheRead || 0, tokens.total || 0);
  const avgCost = totals.sessions > 0 ? totals.costCny / totals.sessions : 0;

  return React.createElement(
    'section',
    { className: 'sd-readout', 'aria-label': '累计指标' },
    React.createElement(
      'div',
      { className: 'sd-readout-cell' },
      React.createElement('span', { className: 'sd-readout-label' }, 'SESSIONS'),
      React.createElement('span', { className: 'sd-readout-value' }, fmtInt(totals.sessions)),
      React.createElement('span', { className: 'sd-readout-sub' }, `${fmtInt(totals.active24h)} active · ${fmtInt(totals.archived)} archived`)
    ),
    React.createElement(
      'div',
      { className: 'sd-readout-cell' },
      React.createElement('span', { className: 'sd-readout-label' }, 'TURNS'),
      React.createElement('span', { className: 'sd-readout-value' }, fmtCompact(totals.turns)),
      React.createElement('span', { className: 'sd-readout-sub' }, `${fmtCompact(totals.steps)} steps`)
    ),
    React.createElement(
      'div',
      { className: 'sd-readout-cell' },
      React.createElement('span', { className: 'sd-readout-label' }, 'TOKENS'),
      React.createElement('span', { className: 'sd-readout-value' }, fmtCompact(tokens.total || 0)),
      React.createElement('span', { className: 'sd-readout-sub' }, `${cacheShare.toFixed(1)}% cache read`)
    ),
    React.createElement(
      'div',
      { className: 'sd-readout-cell' },
      React.createElement('span', { className: 'sd-readout-label' }, 'EST. COST'),
      React.createElement('span', { className: 'sd-readout-value' }, fmtCny(totals.costCny)),
      React.createElement('span', { className: 'sd-readout-sub' }, `${fmtCny(avgCost)} avg / session`)
    ),
    React.createElement(
      'div',
      { className: 'sd-readout-cell' },
      React.createElement('span', { className: 'sd-readout-label' }, 'TOOL CALLS'),
      React.createElement('span', { className: 'sd-readout-value' }, fmtCompact(totals.toolCalls)),
      React.createElement('span', { className: 'sd-readout-sub sd-readout-sub--alert' }, `${fmtInt(totals.toolErrors)} errors`)
    )
  );
}

function ModelStack(props) {
  const models = Array.isArray(props.models) ? props.models : [];
  const palette = ['var(--sr-accent)', 'var(--sr-teal)', 'var(--sr-amber)', 'var(--sr-orange)', 'var(--sr-muted)'];
  const items = models
    .map((model, index) => {
      const value = Number(model.tokens ?? model.value ?? 0);
      return {
        key: model.key || `${model.provider || ''}:${model.model || model.label || index}`,
        label: model.model || model.label || '未知模型',
        value,
        calls: Number(model.calls) || 0,
        color: palette[index % palette.length],
      };
    })
    .filter((item) => item.value > 0);
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const calls = items.reduce((sum, item) => sum + item.calls, 0);
  if (items.length === 0) {
    return React.createElement('div', { className: 'sd-chart-empty' }, props.emptyLabel || 'No data');
  }

  return React.createElement(
    'div',
    { className: 'sd-modelmix' },
    React.createElement(
      'div',
      { className: 'sd-modelmix-bar', role: 'img', 'aria-label': items.map((item) => `${item.label} ${pctOf(item.value, total).toFixed(1)}%`).join('，') },
      items.map((item) =>
        React.createElement('span', {
          key: item.key,
          style: { width: `${Math.max(0.4, (item.value / total) * 100).toFixed(2)}%`, background: item.color },
          title: `${item.label} · ${fmtCompact(item.value)} (${pctOf(item.value, total).toFixed(1)}%)`,
        })
      )
    ),
    React.createElement(
      'div',
      { className: 'sd-modelmix-scale' },
      React.createElement('span', null, '0%'),
      React.createElement('span', null, '100%')
    ),
    React.createElement(
      'div',
      { className: 'sd-modelmix-legend' },
      items.map((item) =>
        React.createElement(
          'div',
          { className: 'sd-modelmix-row', key: item.key },
          React.createElement('span', { className: 'sd-modelmix-dot', style: { background: item.color } }),
          React.createElement('span', { className: 'sd-modelmix-name', title: item.label }, item.label),
          React.createElement('span', { className: 'sd-modelmix-share' }, `${pctOf(item.value, total).toFixed(1)}%`),
          React.createElement('span', { className: 'sd-modelmix-tokens' }, fmtCompact(item.value))
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'sd-modelmix-foot' },
      React.createElement('span', null, `${items.length} MODELS`),
      React.createElement('span', null, `${fmtCompact(calls)} CALLS`)
    )
  );
}

function OverviewCharts(props) {
  const { overview, t } = props;
  const daily = overview.daily || [];
  const totals = overview.totals || {};
  const tokens = totals.tokens || {};
  const models = overview.models || [];
  const totalTurns = daily.reduce((sum, day) => sum + asInt(day.turns), 0);

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'div',
      { className: 'sd-grid' },
      React.createElement(
        Card,
        { className: 'sd-card--chart', title: t('chartActivity'), note: `${fmtCompact(totalTurns)} TURNS · ${daily.length}D` },
        BarsChart({ daily, accessor: (day) => day.turns, ariaLabel: t('chartActivity') })
      ),
      React.createElement(
        Card,
        { className: 'sd-card--chart', title: t('chartModels'), note: 'BY TOKEN' },
        React.createElement(ModelStack, { models, emptyLabel: t('chartEmpty') })
      )
    ),
  );
}

function Overview(props) {
  const { t, onSelect } = props;
  const [range, setRange] = React.useState('30');
  const endpoint = `${API_BASE}/overview?range=${range}`;
  const fetchState = useFetch(endpoint, 60000);
  const data = fetchState.data;
  const totals = (data && data.totals) || {};
  const daily = (data && data.daily) || [];
  const today = daily.length > 0 ? daily[daily.length - 1] : null;

  return React.createElement(
    'div',
    { className: 'sd-shell' },
    React.createElement(
      'header',
      { className: 'sd-hero' },
      React.createElement(
        'div',
        { className: 'sd-hero-main' },
        React.createElement(
          'p',
          { className: 'sd-eyebrow' },
          React.createElement('span', { className: 'sd-pulse' }),
          'LOCAL ANALYTICS',
          React.createElement('span', { className: 'sd-eyebrow-sep' }, '/'),
          'SESSION DASHBOARD'
        ),
        React.createElement('h1', { className: 'sd-title' }, t('title')),
        React.createElement('p', { className: 'sd-sub' }, t('subtitle'))
      ),
      React.createElement(
        'div',
        { className: 'sd-hero-side' },
        React.createElement(
          'div',
          { className: 'sd-hero-meta' },
          React.createElement(
            'div',
            { className: 'sd-hero-meta-cell' },
            React.createElement('span', { className: 'sd-hero-meta-label' }, 'SESSIONS'),
            React.createElement('strong', { className: 'sd-hero-meta-value' }, fmtInt(totals.sessions)),
            React.createElement('span', { className: 'sd-hero-meta-sub' }, `+${fmtInt(totals.active24h)} / 24H`)
          ),
          React.createElement(
            'div',
            { className: 'sd-hero-meta-cell' },
            React.createElement('span', { className: 'sd-hero-meta-label' }, 'WORKSPACES'),
            React.createElement('strong', { className: 'sd-hero-meta-value' }, fmtInt(totals.workspaces)),
            React.createElement('span', { className: 'sd-hero-meta-sub' }, 'LOCAL DIRS')
          ),
          React.createElement(
            'div',
            { className: 'sd-hero-meta-cell' },
            React.createElement('span', { className: 'sd-hero-meta-label' }, 'ACTIVE / 24H'),
            React.createElement('strong', { className: 'sd-hero-meta-value' }, fmtInt(totals.active24h)),
            React.createElement('span', { className: 'sd-hero-meta-sub sd-hero-meta-sub--alert' }, `RUNNING ${fmtInt(totals.running)}`)
          )
        ),
        React.createElement(
          'div',
          { className: 'sd-hero-controls' },
          React.createElement('span', { className: 'sd-controls-note' }, t('rangeLabel')),
          React.createElement(Segmented, {
            value: range,
            onChange: setRange,
            label: t('rangeAll'),
            options: [
              { value: '30', label: t('range30') },
              { value: '7', label: t('range7') },
              { value: 'all', label: t('rangeAll') },
            ],
          }),
          React.createElement(
            Btn,
            { variant: 'primary', onClick: fetchState.refresh, disabled: fetchState.loading, title: t('refresh') },
            IconRefresh({ size: 13 }),
            fetchState.loading ? t('refreshing') : t('refresh')
          )
        ),
        React.createElement(
          'span',
          { className: 'sd-updated' },
          fetchState.updatedAt ? t('updated', { time: fmtShortDate(fetchState.updatedAt) }) : ''
        )
      )
    ),
    today
      ? React.createElement(
          'section',
          { className: 'sd-today', 'aria-label': '今日概览' },
          React.createElement(
            'div',
            { className: 'sd-today-cell sd-today-lead' },
            React.createElement('span', { className: 'sd-today-kicker' }, 'TODAY'),
            React.createElement('strong', { className: 'sd-today-date' }, today.date ? today.date.slice(5) : '—'),
            React.createElement('span', { className: 'sd-today-live' }, React.createElement('i', null), 'LIVE')
          ),
          React.createElement(
            'div',
            { className: 'sd-today-cell' },
            React.createElement('span', { className: 'sd-today-label' }, 'TOKENS'),
            React.createElement('strong', { className: 'sd-today-value' }, fmtCompact(today.tokens || 0)),
            React.createElement('span', { className: 'sd-today-sub' }, 'LOGGED TODAY')
          ),
          React.createElement(
            'div',
            { className: 'sd-today-cell' },
            React.createElement('span', { className: 'sd-today-label' }, 'EST. COST'),
            React.createElement('strong', { className: 'sd-today-value' }, fmtCny(today.costCny || 0)),
            React.createElement('span', { className: 'sd-today-sub' }, 'PEAK + OFF-PEAK')
          ),
          React.createElement(
            'div',
            { className: 'sd-today-cell' },
            React.createElement('span', { className: 'sd-today-label' }, 'TURNS'),
            React.createElement('strong', { className: 'sd-today-value' }, fmtInt(today.turns || 0)),
            React.createElement('span', { className: 'sd-today-sub' }, `${fmtInt(today.calls || 0)} CALLS`)
          ),
          React.createElement(
            'div',
            { className: 'sd-today-cell' },
            React.createElement('span', { className: 'sd-today-label' }, 'SESSIONS'),
            React.createElement('strong', { className: 'sd-today-value' }, fmtInt(today.sessions || 0)),
            React.createElement('span', { className: 'sd-today-sub' }, 'ACTIVE TODAY')
          )
        )
      : null,
    fetchState.error && !data
      ? React.createElement(ErrorState, { title: t('loadErrorTitle'), text: fetchState.error, onRetry: fetchState.refresh, retryLabel: t('retry') })
      : !data
        ? React.createElement(LoadingState, { text: t('loadingText') })
        : React.createElement(
            React.Fragment,
            null,
            fetchState.error
              ? React.createElement('div', { className: 'sd-view-note' }, `${t('loadErrorTitle')}: ${fetchState.error}`)
              : null,
            data.totals && data.totals.tokens && data.totals.tokens.total > 0 && (!data.totals.costCny || (data.daily || []).every((day) => !day.tokens))
              ? React.createElement('div', { className: 'sd-view-note' }, t('engineStale'))
              : null,
            React.createElement(
              'div',
              { className: 'sd-section-head' },
              React.createElement('span', null, '02 / READOUT'),
              React.createElement('span', null, `ALL SESSIONS · ${fmtInt(totals.sessions)}`)
            ),
            React.createElement(KpiRow, { overview: data, t }),
            React.createElement(
              'div',
              { className: 'sd-section-head' },
              React.createElement('span', null, '03 / ACTIVITY'),
              React.createElement('span', null, `LAST ${fmtInt(daily.length)} DAYS · TURNS / DAY`)
            ),
            React.createElement(OverviewCharts, { overview: data, t }),
            React.createElement(
              'div',
              { className: 'sd-section-head' },
              React.createElement('span', null, '04 / SESSIONS'),
              React.createElement('span', null, `ALL WORKSPACES · ${fmtInt(totals.workspaces)}`)
            ),
            React.createElement(
              'div',
              { className: 'sd-grid' },
              React.createElement(
                Card,
                { title: t('sessionsTitle'), note: t('sessionsNote', { n: fmtInt((data.sessions || []).length) }) },
                React.createElement(SessionsTable, { sessions: data.sessions || [], t, onSelect })
              ),
              React.createElement(
                Card,
                {
                  className: 'sd-card--chart',
                  title: t('chartTools'),
                  note: `${fmtCompact((data.tools || []).reduce((sum, tool) => sum + asInt(tool.calls), 0))} CALLS`,
                },
                React.createElement(HBarList, {
                  items: (data.tools || []).map((tool) => ({
                    key: tool.name,
                    label: tool.name,
                    value: tool.calls,
                    extra: tool.errors > 0 ? t('toolErrorsShort', { n: tool.errors }) : '',
                  })),
                  limit: 8,
                  emptyLabel: t('chartEmpty'),
                })
              )
            ),
            React.createElement(
              'p',
              { className: 'sd-sub', style: { marginTop: '14px', fontSize: '11px' } },
              `${t('sourceLog')} · ${data.pricing ? data.pricing.snapshot : ''} · ${t('kpiCostFoot')}`
            )
          )
  );
}

/* ------------------------------------------------------------------ */
/* 会话明细                                                           */
/* ------------------------------------------------------------------ */

function MessageBlock(props) {
  const { role, text, emptyText, t, tone } = props;
  const [expanded, setExpanded] = React.useState(false);
  const content = typeof text === 'string' ? text.trim() : '';
  const long = content.length > 420;

  return React.createElement(
    'div',
    { className: `sd-msg${tone === 'user' ? ' sd-msg--user' : ''}` },
    React.createElement('span', { className: 'sd-msg-role' }, role),
    React.createElement(
      'div',
      { style: { minWidth: 0 } },
      content
        ? React.createElement(
            React.Fragment,
            null,
            React.createElement(
              'div',
              {
                className: `sd-msg-text${tone === 'user' ? ' sd-msg-text--user' : ''}`,
                'data-clamp': String(long && !expanded),
              },
              content
            ),
            long
              ? React.createElement(
                  'button',
                  { type: 'button', className: 'sd-msg-more', onClick: () => setExpanded((value) => !value) },
                  expanded ? t('collapse') : t('expand')
                )
              : null
          )
        : React.createElement('div', { className: 'sd-msg-empty' }, emptyText || t('noResponse'))
    )
  );
}

function TurnCard(props) {
  const { turn, t } = props;
  const tokens = turn.tokens || {};
  const toolChips = (turn.tools || []).slice(0, 5);

  return React.createElement(
    'article',
    { className: 'sd-turn' },
    React.createElement(
      'header',
      { className: 'sd-turn-head' },
      React.createElement(
        'span',
        { className: 'sd-turn-when' },
        turn.startTime ? React.createElement('span', { title: fmtDateTime(turn.startTime) }, fmtShortDate(turn.startTime)) : null,
        turn.durationMs ? React.createElement('em', null, fmtDuration(turn.durationMs)) : null
      ),
      React.createElement(
        'span',
        { className: 'sd-turn-metrics' },
        typeof turn.steps === 'number' && turn.steps > 0 ? React.createElement('span', null, `${turn.steps} ${t('detailSteps')}`) : null,
        turn.calls ? React.createElement('span', null, `${turn.calls} calls`) : null,
        turn.retries > 0 ? React.createElement('span', null, `${turn.retries} retries`) : null
      ),
      turn.reason && turn.reason !== 'completed' ? React.createElement(Chip, { tone: 'warn' }, String(turn.reason)) : null,
      React.createElement('span', { className: 'sd-turn-spacer' }),
      turn.tokens && turn.tokens.total > 0
        ? React.createElement(
            'span',
            { className: 'sd-turn-cost', title: `${t('tokensIn')} ${fmtInt(tokens.uncachedInput)} · ${t('tokensCache')} ${fmtInt(tokens.cacheRead)} · ${t('tokensOut')} ${fmtInt(tokens.output)}` },
            React.createElement('b', null, fmtCny(turn.costCny) + (turn.estimated ? '*' : '')),
            React.createElement('span', null, `${fmtCompact(tokens.total)} tokens`)
          )
        : null
    ),
    React.createElement(
      'div',
      { className: 'sd-turn-body' },
      React.createElement(MessageBlock, {
        role: t('roleUser'),
        text: turn.prompt,
        emptyText: turn.outlineOnly ? t('noPrompt') : t('autoTurn'),
        tone: 'user',
        t,
      }),
      React.createElement(MessageBlock, {
        role: t('roleAssistant'),
        text: turn.response,
        emptyText: t('noResponse'),
        t,
      }),
      toolChips.length > 0
        ? React.createElement(
            'div',
            { className: 'sd-turn-foot' },
            toolChips.map((tool) =>
              React.createElement(
                Chip,
                { key: tool.name, tone: tool.errors > 0 ? 'error' : undefined, title: `${tool.name} × ${tool.calls}` },
                `${tool.name} × ${tool.calls}`
              )
            ),
            (turn.toolErrors || 0) > 0 ? React.createElement(Chip, { tone: 'error' }, t('toolErrors', { n: turn.toolErrors })) : null,
            turn.models && turn.models.length > 0
              ? React.createElement(Chip, { tone: 'model' }, turn.models[0].model)
              : null
          )
        : null
    )
  );
}

function TurnTimeline(props) {
  const { turns, t } = props;
  const [limit, setLimit] = React.useState(40);
  const list = Array.isArray(turns) ? turns : [];
  if (list.length === 0) {
    return React.createElement(EmptyState, { title: t('noTurns'), text: t('noTurnsHint') });
  }
  const visible = list.slice(0, limit);
  return React.createElement(
    'div',
    null,
    React.createElement(
      'div',
      { className: 'sd-timeline' },
      visible.map((turn) =>
        React.createElement(
          'div',
          { className: 'sd-tl-item', key: turn.turn },
          React.createElement(
            'div',
            { className: 'sd-tl-rail' },
            React.createElement('span', { className: 'sd-tl-node' }, `#${turn.turn}`),
            React.createElement('span', { className: 'sd-tl-line' })
          ),
          React.createElement(TurnCard, { turn, t })
        )
      )
    ),
    list.length > visible.length
      ? React.createElement(
          'div',
          { style: { display: 'flex', justifyContent: 'center', marginTop: '10px' } },
          React.createElement(Btn, { size: 'sm', onClick: () => setLimit((n) => n + 60) }, t('loadMore'))
        )
      : null,
    React.createElement(
      'div',
      { className: 'sd-card-note', style: { marginTop: '8px', textAlign: 'right' } },
      t('turnsShown', { a: visible.length, b: list.length })
    )
  );
}

function DetailMeta(props) {
  const { detail, t } = props;
  const session = detail.session || {};
  const rows = [
    [t('metaWorkspace'), session.workspace || '—'],
    [t('metaPath'), session.workspacePath || session.cwd || '—'],
    [t('metaPreset'), session.preset || '—'],
    [t('metaCreated'), fmtDateTime(session.createdAt)],
    [t('metaLastActive'), fmtDateTime(session.lastActiveAt)],
    [t('metaSource'), detail.source === 'log' ? t('sourceLog') : t('sourceProjection')],
  ];
  if (detail.coverage && detail.coverage.logFile) {
    rows.push([t('metaLogFile'), detail.coverage.logFile]);
  }
  return React.createElement(
    'div',
    { className: 'sd-meta-list' },
    rows.map(([key, value]) =>
      React.createElement(
        'div',
        { className: 'sd-meta-row', key },
        React.createElement('span', { className: 'sd-meta-key' }, key),
        React.createElement('span', { className: 'sd-meta-val', title: String(value) }, String(value))
      )
    )
  );
}

function DetailCharts(props) {
  const { detail, t } = props;
  const models = (detail.models || []).map((model, index) => ({
    key: `${model.provider || ''}::${model.model}`,
    label: model.model,
    value: model.tokens,
    extra: fmtCompact(model.tokens),
    color: seriesColor(index),
  }));
  const tools = (detail.tools || []).map((tool) => ({
    key: tool.name,
    label: tool.name,
    value: tool.calls,
    extra: tool.errors > 0 ? t('toolErrorsShort', { n: tool.errors }) : '',
  }));

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      Card,
      { className: 'sd-card--chart', title: t('chartModels'), note: 'BY TOKEN' },
      React.createElement(ModelStack, { models: detail.models || [], emptyLabel: t('chartEmpty') })
    ),
    React.createElement(
      'div',
      { className: 'sd-side-card' },
      React.createElement(
        Card,
        { className: 'sd-card--chart', title: t('chartTools'), note: 'BY CALLS' },
        HBarList({ items: tools, limit: 8, emptyLabel: t('chartEmpty') })
      )
    ),
    React.createElement(
      'div',
      { className: 'sd-side-card' },
      React.createElement(Card, { title: t('detailMeta') }, React.createElement(DetailMeta, { detail, t }))
    )
  );
}

function SessionDetail(props) {
  const { sessionId, t, onBack, onOpen, uiWorkspace } = props;
  const fetchState = useFetch(`${API_BASE}/session/${encodeURIComponent(sessionId)}`, 0);
  const data = fetchState.data;
  const session = data ? data.session : null;
  const tokens = (data && data.tokens) || {};
  const cacheShare = pctOf(tokens.cacheRead || 0, tokens.total || 0);

  const openSession = () => {
    try {
      if (uiWorkspace && typeof uiWorkspace.openSession === 'function') uiWorkspace.openSession(sessionId);
      else if (onOpen) onOpen(sessionId);
    } catch (error) {
      console.error('[session-dashboard] 打开会话失败', error);
    }
  };

  const stats = data
    ? [
        { label: 'TURNS', value: fmtInt(session.turns) },
        { label: 'STEPS', value: fmtInt(session.steps) },
        { label: 'TOKENS', value: fmtCompact(tokens.total || 0), title: fmtInt(tokens.total) },
        { label: 'TOOL CALLS', value: fmtInt(session.toolCalls) },
        { label: 'TIME', value: fmtDuration(session.durationMs) },
        { label: 'MODELS', value: fmtInt((data.models || []).length) },
      ]
    : [];

  return React.createElement(
    'div',
    { className: 'sd-shell' },
    React.createElement(
      'header',
      { className: 'sd-detail-hero' },
      React.createElement(
        'div',
        { className: 'sd-detail-hero-copy' },
        React.createElement(
          Btn,
          { variant: 'ghost', size: 'sm', onClick: onBack, icon: IconBack({ size: 13 }) },
          t('back')
        ),
        React.createElement(
          'p',
          { className: 'sd-eyebrow' },
          React.createElement('span', { className: 'sd-pulse' }),
          t('sessionReport'),
          React.createElement('span', { className: 'sd-eyebrow-sep' }, '/'),
          React.createElement('span', null, session ? fmtDateTime(session.createdAt) : '')
        ),
        React.createElement('h2', { className: 'sd-detail-title' }, session ? session.title : sessionId),
        session
          ? React.createElement(
              'div',
              { className: 'sd-detail-chips' },
              React.createElement(Chip, { tone: 'model' }, session.model || t('unknownModel')),
              React.createElement(Chip, null, session.workspace || '—'),
              session.preset ? React.createElement(Chip, null, session.preset) : null,
              React.createElement(
                Chip,
                { tone: session.status === 'running' ? 'warn' : undefined },
                React.createElement('i', { className: 'sd-chip-dot', 'data-state': session.status }),
                (session.status === 'running' ? 'RUNNING' : session.status === 'archived' ? 'ARCHIVED' : 'IDLE')
              ),
              session.costEstimated ? React.createElement(Chip, { tone: 'warn' }, t('costEstimate')) : null
            )
          : null
      ),
      React.createElement(
        'div',
        { className: 'sd-detail-hero-side' },
        data
          ? React.createElement(
              'div',
              { className: 'sd-score' },
              React.createElement('span', { className: 'sd-score-label' }, t('detailCost')),
              React.createElement('strong', { className: 'sd-score-value' }, fmtCny(data.costCny)),
              React.createElement(
                'span',
                { className: 'sd-score-foot' },
                data.costEstimated ? t('costEstimate') : t('kpiCostFoot')
              )
            )
          : null,
        React.createElement(
          'div',
          { className: 'sd-detail-actions' },
          React.createElement(
            Btn,
            { onClick: fetchState.refresh, disabled: fetchState.loading, title: t('refresh') },
            IconRefresh({ size: 13 }),
            fetchState.loading ? t('refreshing') : t('refresh')
          ),
          React.createElement(Btn, { onClick: openSession, title: t('openInSession') }, IconOpen({ size: 13 }), t('openInSession'))
        ),
        React.createElement(
          'span',
          { className: 'sd-updated' },
          fetchState.updatedAt ? t('updated', { time: fmtShortDate(fetchState.updatedAt) }) : ''
        )
      )
    ),
    fetchState.error && !data
      ? React.createElement(ErrorState, { title: t('loadErrorTitle'), text: fetchState.error, onRetry: fetchState.refresh, retryLabel: t('retry') })
      : !data
        ? React.createElement(LoadingState, { text: t('loadingText') })
        : React.createElement(
            React.Fragment,
            null,
            React.createElement(
              'div',
              { className: 'sd-section-head' },
              React.createElement('span', null, '01 / SUMMARY'),
              React.createElement('span', null, 'LOG + PROJECTION')
            ),
            React.createElement(
              'div',
              { className: 'sd-statstrip' },
              stats.map((stat) =>
                React.createElement(
                  'div',
                  { className: 'sd-stat', key: stat.label },
                  React.createElement('span', { className: 'sd-stat-label' }, stat.label),
                  React.createElement('strong', { className: 'sd-stat-value', title: stat.title }, stat.value)
                )
              )
            ),
            React.createElement(
              'div',
              { className: 'sd-compose' },
              React.createElement(
                'div',
                { className: 'sd-compose-head' },
                React.createElement('span', { className: 'sd-compose-title' }, t('tokenComposition')),
                React.createElement(
                  'span',
                  { className: 'sd-compose-hit' },
                  `${cacheShare.toFixed(1)}% ${t('cacheHit')}`
                )
              ),
              React.createElement(StackedTokens, { tokens, t })
            ),
            data.outlineOnly
              ? React.createElement(
                  'div',
                  { className: 'sd-view-note' },
                  session.hasLog ? t('engineStale') : t('outlineNote')
                )
              : React.createElement('div', { className: 'sd-view-note' }, t('logNote')),
            React.createElement(
              'div',
              { className: 'sd-section-head' },
              React.createElement('span', null, '02 / TIMELINE'),
              React.createElement('span', null, `${fmtInt((data.turns || []).length)} TURNS`)
            ),
            React.createElement(
              'div',
              { className: 'sd-detail-grid' },
              React.createElement(
                Card,
                { className: 'sd-card--timeline', title: t('detailTimeline'), note: t('detailTimelineNote', { n: fmtInt((data.turns || []).length) }) },
                React.createElement(TurnTimeline, { turns: data.turns || [], t })
              ),
              React.createElement('div', { className: 'sd-rail' }, React.createElement(DetailCharts, { detail: data, t }))
            )
          )
  );
}

/* ------------------------------------------------------------------ */
/* 主面板 / 会话内视图                                                 */
/* ------------------------------------------------------------------ */

function DashboardPanel(props) {
  const { t, locale, uiWorkspace } = props;
  useLocaleRevision(locale);
  const [selected, setSelected] = React.useState(null);
  return React.createElement(
    'div',
    { className: 'sd-root' },
    selected
      ? React.createElement(SessionDetail, { sessionId: selected, t, uiWorkspace, onBack: () => setSelected(null) })
      : React.createElement(Overview, { t, onSelect: setSelected })
  );
}

function SessionView(props) {
  const { t, locale } = props;
  useLocaleRevision(locale);
  const sessionId = typeof props.sessionId === 'string' ? props.sessionId : null;
  const fetchState = useFetch(sessionId ? `${API_BASE}/session/${encodeURIComponent(sessionId)}` : `${API_BASE}/health`, sessionId ? 30000 : 0, { enabled: Boolean(sessionId) });
  const data = fetchState.data;
  const session = data ? data.session : null;

  if (!sessionId) {
    return React.createElement(
      'div',
      { className: 'sd-view sd-root' },
      React.createElement(EmptyState, { title: t('viewEmpty'), text: t('viewEmptyHint') })
    );
  }

  return React.createElement(
    'div',
    { className: 'sd-view sd-root' },
    React.createElement(
      'div',
      { className: 'sd-shell' },
      React.createElement(
        'header',
        { className: 'sd-view-hero' },
        React.createElement(
          'div',
          { className: 'sd-view-hero-copy' },
          React.createElement(
            'p',
            { className: 'sd-eyebrow' },
            React.createElement('span', { className: 'sd-pulse' }),
            t('sessionReport'),
            React.createElement('span', { className: 'sd-eyebrow-sep' }, '/'),
            React.createElement('span', null, session ? fmtDateTime(session.createdAt) : fmtDateTime(Date.now()))
          ),
          React.createElement('h2', { className: 'sd-view-title' }, session ? session.title : t('viewTitle')),
          React.createElement('p', { className: 'sd-sub' }, t('viewSubtitle')),
          session
            ? React.createElement(
                'div',
                { className: 'sd-detail-chips' },
                React.createElement(Chip, { tone: 'model' }, session.model || t('unknownModel')),
                React.createElement(Chip, null, session.workspace || '—'),
                React.createElement(
                  Chip,
                  { tone: session.status === 'running' ? 'warn' : undefined },
                  React.createElement('i', { className: 'sd-chip-dot', 'data-state': session.status }),
                  (session.status === 'running' ? 'RUNNING' : session.status === 'archived' ? 'ARCHIVED' : 'IDLE')
                )
              )
            : null
        ),
        React.createElement(
          'div',
          { className: 'sd-view-actions' },
          React.createElement(
            Btn,
            { variant: 'primary', size: 'sm', onClick: fetchState.refresh, disabled: fetchState.loading, title: t('refresh') },
            IconRefresh({ size: 12 }),
            fetchState.loading ? t('refreshing') : t('refresh')
          ),
          React.createElement(
            'span',
            { className: 'sd-updated' },
            fetchState.updatedAt ? t('updated', { time: fmtShortDate(fetchState.updatedAt) }) : ''
          )
        )
      ),
      fetchState.error && !data
        ? React.createElement(ErrorState, { title: t('loadErrorTitle'), text: fetchState.error, onRetry: fetchState.refresh, retryLabel: t('retry') })
        : !data
          ? React.createElement(LoadingState, { text: t('loadingText') })
          : React.createElement(
              React.Fragment,
              null,
              React.createElement(
                'section',
                { className: 'sd-readout sd-readout--compact', 'aria-label': '本会话指标' },
                React.createElement(
                  'div',
                  { className: 'sd-readout-cell' },
                  React.createElement('span', { className: 'sd-readout-label' }, 'TURNS'),
                  React.createElement('span', { className: 'sd-readout-value' }, fmtInt(session.turns)),
                  React.createElement('span', { className: 'sd-readout-sub' }, `${fmtInt(session.steps)} steps`)
                ),
                React.createElement(
                  'div',
                  { className: 'sd-readout-cell' },
                  React.createElement('span', { className: 'sd-readout-label' }, 'TOKENS'),
                  React.createElement('span', { className: 'sd-readout-value' }, fmtCompact((data.tokens || {}).total || 0)),
                  React.createElement('span', { className: 'sd-readout-sub' }, `${pctOf((data.tokens || {}).cacheRead || 0, (data.tokens || {}).total || 0).toFixed(1)}% cache`)
                ),
                React.createElement(
                  'div',
                  { className: 'sd-readout-cell' },
                  React.createElement('span', { className: 'sd-readout-label' }, 'EST. COST'),
                  React.createElement('span', { className: 'sd-readout-value' }, fmtCny(data.costCny)),
                  React.createElement('span', { className: 'sd-readout-sub' }, data.costEstimated ? t('costEstimate') : 'PEAK + OFF-PEAK')
                ),
                React.createElement(
                  'div',
                  { className: 'sd-readout-cell' },
                  React.createElement('span', { className: 'sd-readout-label' }, 'TOOL CALLS'),
                  React.createElement('span', { className: 'sd-readout-value' }, fmtCompact(session.toolCalls)),
                  React.createElement('span', { className: 'sd-readout-sub sd-readout-sub--alert' }, `${fmtInt(session.toolErrors)} errors`)
                )
              ),
              React.createElement(
                'div',
                { className: 'sd-view-note' },
                data.outlineOnly ? (session.hasLog ? t('engineStale') : t('outlineNote')) : t('logNote')
              ),
              React.createElement(
                'div',
                { className: 'sd-detail-grid' },
                React.createElement(
                  Card,
                  { className: 'sd-card--timeline', title: t('detailTimeline'), note: t('detailTimelineNote', { n: fmtInt((data.turns || []).length) }) },
                  React.createElement(TurnTimeline, { turns: data.turns || [], t })
                ),
                React.createElement(
                  'div',
                  { className: 'sd-rail' },
                  React.createElement(
                    Card,
                    { className: 'sd-card--chart', title: t('chartModels'), note: 'BY TOKEN' },
                    React.createElement(ModelStack, { models: data.models || [], emptyLabel: t('chartEmpty') })
                  ),
                  React.createElement(
                    'div',
                    { className: 'sd-side-card' },
                    React.createElement(
                      Card,
                      { className: 'sd-card--chart', title: t('chartTools'), note: 'BY CALLS' },
                      React.createElement(HBarList, {
                        items: (data.tools || []).map((tool) => ({ key: tool.name, label: tool.name, value: tool.calls, extra: tool.errors > 0 ? t('toolErrorsShort', { n: tool.errors }) : '' })),
                        limit: 7,
                        emptyLabel: t('chartEmpty'),
                      })
                    )
                  )
                )
              )
            )
    )
  );
}

/* ------------------------------------------------------------------ */
/* 插件入口                                                           */
/* ------------------------------------------------------------------ */

const inject = ['slots'];

function injectStyles() {
  if (typeof document === 'undefined') return () => {};
  if (document.getElementById(STYLE_ID)) return () => {};
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.setAttribute('data-dsh-session-dashboard-style', '');
  style.textContent = CSS;
  document.head.appendChild(style);
  return () => {
    if (style.isConnected) style.remove();
  };
}

function apply(ctx) {
  const locale = typeof ctx.get === 'function' ? ctx.get('locale') : undefined;
  const uiWorkspace = typeof ctx.get === 'function' ? ctx.get('uiWorkspace') : undefined;

  let translate = (key, vars) => interpolate(DICT.zh[key] || key, vars);
  if (locale) {
    const disposers = [];
    try {
      if (typeof locale.register === 'function') {
        disposers.push(locale.register(LOCALE_NS, 'zh', DICT.zh));
        disposers.push(locale.register(LOCALE_NS, 'en', DICT.en));
      }
      if (typeof locale.bind === 'function') {
        const bound = locale.bind(LOCALE_NS);
        translate = (key, vars) => {
          const value = bound(key);
          return interpolate(value && value !== key ? value : DICT.zh[key] || key, vars);
        };
      }
    } catch (error) {
      console.warn('[session-dashboard] 文案注册失败，使用内置中文', error);
    }
    if (disposers.length > 0) {
      ctx.effect(
        () => () => {
          for (const dispose of disposers) {
            try {
              dispose();
            } catch {
              /* 已卸载 */
            }
          }
        },
        'session-dashboard: locale'
      );
    }
  }

  const removeStyles = injectStyles();
  ctx.effect(() => () => removeStyles(), 'session-dashboard: styles');

  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      { name: 'sidebar.panellist', id: PANEL_ID, order: 5, label: () => translate('panelLabel') },
      IconDashboard
    )
  );

  ctx.slots.inject('main', () =>
    ctx.slots.register({ name: 'main', key: PANEL_ID }, () =>
      React.createElement(DashboardPanel, { t: translate, locale, uiWorkspace })
    )
  );

  ctx.slots.inject('conversation.view', () =>
    ctx.slots.register(
      { name: 'conversation.view', id: VIEW_ID, order: 45, label: () => translate('viewLabel') },
      (slotProps) => React.createElement(SessionView, { ...slotProps, t: translate, locale })
    )
  );

  ctx.effect(() => {
    window.__DSH_SESSION_DASHBOARD__ = {
      panelId: PANEL_ID,
      viewId: VIEW_ID,
      apiBase: API_BASE,
      components: {
        DashboardPanel,
        Overview,
        KpiRow,
        OverviewCharts,
        SessionsTable,
        SessionDetail,
        SessionView,
        TurnCard,
        TurnTimeline,
        Donut,
        ModelStack,
        BarsChart,
        AreaChart,
        HBarList,
        MessageBlock,
      },
      open: () => {
        try {
          const layout = typeof ctx.get === 'function' ? ctx.get('layout') : undefined;
          if (layout && typeof layout.selectPanel === 'function') layout.selectPanel(PANEL_ID);
        } catch {
          /* 忽略 */
        }
      },
    };
    return () => {
      delete window.__DSH_SESSION_DASHBOARD__;
    };
  }, 'session-dashboard: automation hook');
}

exports.apply = apply;
exports.inject = inject;
