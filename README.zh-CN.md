# dsh-session-dashboard — 会话仪表盘

一个真实的 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 插件：给 **DSH 上的任意会话与对话** 做一份本地、只读的仪表盘。

- **侧栏入口「会话仪表盘」**：全部会话的总览 —— Token、估算成本、轮次、工具调用、模型构成、每日活动，以及可搜索、可排序的会话表。
- **会话内「仪表盘」标签**：任意会话打开展开后，多一个 View，实时显示**当前对话**的逐轮时间线、每轮 Token / 成本 / 耗时 / 工具、模型与工具构成。
![总览](docs/preview.png)

![会话明细](docs/preview-detail.png)

- 数据只读本机 `~/.dsh`（会话投影缓存 + 会话日志），不联网、不改宿主数据；缓存写在插件自己的 `data/`。

## 功能

### 总览（侧栏 → 会话仪表盘）

- 视觉：Signal Room 技术编辑部风格 —— Masthead、今日深色数据带、方角细线数据读表、平涂柱状图、横向模型构成、会话表与工具榜并排、纵向时间线；浅色/深色自动适配。

- 今日深色数据带 + 5 格数据读表：会话数（24h 活跃/归档）、对话轮次（步骤）、Token 总量（缓存占比）、按官方价目表的估算成本、工具调用（失败数）。
- 图表：近 7/30 天对话活动（平涂柱状 + 均值线）、横向模型构成（Token 占比）、工具 Top；会话表与工具榜并排。
- 会话表：标题/工作区/模型/轮次/Token/成本/工具/最近活跃，支持搜索、表头排序、分页加载；右上角「每日范围」切换 7 天 / 30 天 / 全部（影响每日图表窗口）。
- 点击任意会话 → 逐轮明细。

### 会话明细

- 6+ 个指标：轮次、步骤、Token、成本、工具调用、模型+工具耗时、缓存命中、输出。
- 逐轮时间线：每轮的序号、时间、耗时、步骤数、调用数、Token、成本、模型、工具；用户提示与助手回复（超长可展开）。
- 右侧：模型构成、工具 Top、会话信息（工作区、路径、预设、创建/活跃时间、数据来源、日志文件）。
- 没有可解析日志的会话自动退化为投影缓存摘要，并在页面明确标注。

### 会话内视图

在任意会话顶部 View 栏选择「仪表盘」：实时展示本会话的 KPI、逐轮时间线与模型/工具构成，每 30 秒自动刷新；适合边聊边看。

## 安装

要求：DeepSeek Harness `>= 0.2.0`（已在桌面版 `0.2.2-rc.1` 核对）、Node `>= 20`。

在 DSH 的 **Plugins** 页搜索 `dsh-session-dashboard` 安装，或用命令行：

```sh
# 从 GitHub 源码安装
dsh plugin --profile web add github:349840432m-dev/dsh-session-dashboard

# 或安装预构建 Release 包（免构建、免 build 授权）
dsh plugin --profile web add https://github.com/349840432m-dev/dsh-session-dashboard/releases/latest/download/dsh-session-dashboard.tgz

# 或本地目录
dsh plugin --profile <profile> add link:/绝对路径/dsh-session-dashboard
```

装好后 **重启一次 DSH**（Host 半边的 JS 模块在启动时加载；只改 Web 半边时刷新页面即可）。

左侧边栏出现「会话仪表盘」；任意会话的 View 栏出现「仪表盘」。

> 桌面版的 profile 由应用自己的插件管理器管理，请在应用内 **设置 → 插件** 安装；命令行只会写进你指定的 profile。

## 数据来源与口径

| 数据源 | 提供什么 |
|---|---|
| `~/.dsh/storages/session_projcache/sessions/*.json` | 权威 Token 总量、标题、模型、轮次/步骤、创建时间、轮次摘要 |
| `~/.dsh/sessions/<slug>/<sessionDir>/session*.jsonl.zstd` | 逐轮提示/回复、逐次调用 usage、工具调用、耗时、每日明细 |
| `~/.dsh/storages/workspace.json` | 工作区名称、会话归档状态 |

- Token 总量以投影缓存为准；逐轮 Token/工具/成本来自会话日志（两者口径在页面分开标注）。
- 成本按官方价目表 + **逐次调用发生时间**判定峰谷；无日志会话用全机混合单价估算并标 `*`。价目表快照：2026-11-03。
- 缓存写入阈值 / 时间线只覆盖能解析的日志；页面标注数据来源与覆盖率。
- 会话日志是**多帧 zstd**（每次追加一帧）。DSH 桌面宿主内置 Node 24.21 的 `zstdDecompressSync` 只解第一帧，本插件按 RFC 8878 逐帧解析，兼容宿主与独立 Node，并容忍写入中的尾部残帧。

## 本地 HTTP 接口（只读）

Host 半边在 DSH 自带 webServer 上注册同源前缀路由，供 Web 半边调用：

| 路径 | 说明 |
|---|---|
| `GET /session-dashboard-api/health` | 引擎状态、缓存进度、会话/日志数量 |
| `GET /session-dashboard-api/overview?range=7\|30\|all` | 总览（KPI、模型、工具、每日、会话列表） |
| `GET /session-dashboard-api/session/<sessionId>` | 单会话明细（逐轮） |

- 只支持 GET，`cache-control: no-store`；不提供写操作。
- 路由只绑定在本机回环地址；不添加 CORS 头。同源页面可用，外部网页读不到响应；本机进程本就可读 `~/.dsh`，风险面不扩大。

## 开发

```sh
node build.mjs                 # 构建 lib/client.js（Web 半边）
node verify/engine.test.mjs    # 引擎：真实会话数据
node verify/routes.test.mjs    # HTTP 路由
node verify/client.test.mjs    # 客户端产物冒烟（最小 React 桩 + 真实数据）
```

独立跑引擎 / 面板数据（不装插件）：

```sh
node -e "import('./lib/engine/index.js').then(async ({DashboardEngine}) => {
  const e = new DashboardEngine({ dataRoot: process.env.HOME + '/.dsh', cacheDir: './data' });
  console.log(JSON.stringify(await e.overview({ rangeDays: 30 })).slice(0, 200));
  e.dispose();
})"
```

## 包结构

```
dsh-session-dashboard/
  package.json            # Host + dsh.client 声明（零依赖）
  cordis.patch.yml        # 一行：id: session-dashboard
  icon.svg / assets/      # 插件市场标题、描述、图标（icon-180.png 供市场卡片）
  lib/index.js            # Host：路由 + 引擎 + data/status.json
  lib/engine/             # pricing / scan / index（聚合与缓存）/ routes
  lib/client.js           # 构建产物：侧栏入口 + 主面板 + 会话内 View
  src/runtime/            # 客户端源码（dashboard.js / dashboard.css）
  build.mjs               # 零依赖打包脚本
  verify/                 # 测试（不随包分发）
  data/                   # 运行期缓存（cache.json、status.json，已 gitignore）
```

## 已知限制

- 成本是估算值，不是官方账单；法定节假日未排除。
- 逐轮文本上限 4000 字符（超出以 `…` 截断）；明细一次返回全部轮次，前端每 40 轮分页展示。
- 会话日志被截断/损坏时按已解出的前缀展示，并在接口中标记 `truncated`。
- 首次冷启动需解析全部日志（本机 375 会话约 3 秒）；之后按 mtime+size 增量，通常几十毫秒。
- 修改 Host 代码后需要重启 DSH Desktop（Node ESM 模块缓存）。

## 许可

MIT，见 [LICENSE](LICENSE)。
