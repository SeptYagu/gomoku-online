# 五子棋在线 · 界面约定

玩家进入页面后，需要先知道谁走、能否落子、下一步能做什么。首屏为棋盘和当前决定留空间。资料、聊天和历史放在相邻区域，查看它们时保留棋局和座位。

## 使用场景与选型

入口为 `/[locale]`、`/[locale]/feedback` 和 `/[locale]/profile/[playerId]`。保留 `GameShell` 的模式切换、邀请与恢复流程，以及牌桌已有的权限派生。原版在 390 × 844 的中文人机页中，棋盘下边缘到达 911px，玩家首屏看不见最后几行。新布局把先手、难度等设置移到棋盘与悔棋操作之后，在同一视口把棋盘下边缘移至 573px。

**唯一主体系为 [Fluent 2 Layout](https://fluent2.microsoft.design/layout)**。Web 间距表和混合栅格适用于这组约束。定宽侧栏容纳玩家与计时操作，棋盘随剩余宽高等比缩放。用 900px 和 901px 两侧的实测结果验证何时改为单栏。颜色、字体、棋盘几何、页面宽度、断点和工作区顺序由项目决定。

2026-12-28 对照了六个官方来源。采用 Fluent 2 的 Spacing and proximity、Grid、Alignment 和 Responsive design。[Apple HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout) 用于复核操作优先级和转向，[Material 3 Canonical examples](https://m3.material.io/foundations/layout/canonical-examples/overview) 的静态入口只返回脚本加载提示，另据 [Android 官方自适应布局](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts) 复核主辅区关系。[Carbon Spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview)、[Atlassian Spacing](https://atlassian.design/foundations/spacing) 和 [Ant Design Layout](https://ant.design/docs/spec/layout/) 只参与候选比较。CSS 统一用 Web 单位，未混用其他体系的尺寸表。

## 页面骨架与阅读顺序

| 区域与实现 | 桌面视口 | 窄屏与键盘 |
| --- | --- | --- |
| `GameShell`、`LocaleSwitcher` | 标识、三种模式、反馈和系统操作分成三组。当前模式有下划线和选中状态。 | 让模式独占第二行。语言菜单保留六个本地名称，Escape 收起并还原焦点。主题、语言不占用棋盘上方的单独面板。 |
| `LocalGameView`、`AiGameView` | 棋盘和状态卡沿顶边对齐。手数与回合同组，悔棋和重开在下，随后是 AI 设置、行棋记录和广告预留位。 | 按回合、棋盘、动作、设置、记录的顺序纵排。重开为实色，悔棋为描边。局中改先手或难度时保留下局生效提示及撤回入口。 |
| `OnlineLobbyView` | 身份、随机匹配和好友入口在起始列，房间列表同顶。带标题的聊天与排行按需展开。 | 同页保留注册、登录、访客和分享路径。没有公开房间时给出匹配、建房、人机入口。链接、房间码、公开标识和原始账户 ID 共用一个输入框。 |
| `GameTableView`、`TableSidebarTabs` | 决策条与侧栏同顶。棋盘上方显示当前任务、悔棋倒计时或回放，下方为高频操作。玩家、观战者和聊天等在侧栏。 | 先看任务和落点，再看操作栏、玩家和侧栏选项。历史、聊天与房间信息用方向键和 Home、End 切换。回放保持棋盘只读。 |
| 反馈、公开资料 | 反馈表单上限 664px。战绩区域按至少 480px 的卡片自动分列，统计栏六列。 | 统计栏至 900px 改三列，至 540px 改两列，记录卡内部同时改为单列。保留逐步回放、滑块、下载、表单错误与返回入口。 |

### 换栏规则

- 主体计算为容器可用宽度减去两侧 `--page-edge`，一般上限 1104px。桌面棋盘工作区为 `minmax(0, 1fr) var(--rail-width)`。大厅为 `minmax(336px, 38%) minmax(0, 1fr)`，两栏间距取 `--gutter`。
- 视口宽 ≥1152px 时边距与栏间距为 32px，侧栏 320px。901–1151px 改为 24px 和 304px。901px 减去边距、栏间距和侧栏后还剩 525px，能显示完整棋盘与较长的法语操作。≤900px 同页单列，内容上限 668px，边距与组距 16px。≤479px 边距与组距降到 12px，好友加入表单纵排。≤374px 先让出头像和装饰图标。
- 头部容器随字体换行。以根字号 16px 为例，宽 <78em（1248px）放松三列居中，64em 至 <72em 只显示反馈图标，<64em（1024px）改两行，≤43.75em（700px）收拢语言按钮。<30em（480px）压缩装饰，<23.4375em（375px）腾出更多模式文字空间，<18em 时模式独占各行。阿语 18em 至 <30em 等分三列，为完整的人机标签保留空间。
- `--play-limit` 先扣头部、两道上下留白和页脚，再限制在 440–752px，实际棋盘服从可用列宽。联机 `--table-limit` 为任务及操作预留 160px，限制在 368–708px。高度 ≤799px 压缩头部和留白。横屏高度 ≤479px 时可纵向滚动把棋盘放到可视区中央。
- 牌桌决策容器 ≤540px 时先移除悔棋询问的装饰，保留两项响应和秒数。设置或历史容器 <15.5em 时单列。长昵称、说明和聊天可换行，列表内滚动。追随最新项时按完整行展示本地坐标，上翻阅读后暂停跟随，回到底部恢复。

## Tokens 与视觉层级

统一入口为 [globals.css](src/app/globals.css)，基础值与主题只在 [tokens.css](src/app/styles/tokens.css) 定义。各工作区通过 `base.css`、`board.css`、`play.css`、`lobby.css`、`table.css`、`pages.css` 消费。下表是默认桌面值，字体以 16px 的根字号换算，主题色按浅色、深色排列。

| 语义 | 真实名称和默认解析值 | 依据与使用位置 |
| --- | --- | --- |
| 基础间距 | `--size40`、`--size80`、`--size120`、`--size160`、`--size200`、`--size240`、`--size320`、`--size400`、`--size480` 依次为 4、8、12、16、20、24、32、40、48px | Fluent 2 Web 同名档位的 CSS 映射。选择具体档位是项目决定。 |
| 同组元素 | `--tight → --size40`，`--related → --size80`，`--row-gap → --size120` | 分别用于标题和说明、图标和文字、列表与相邻按钮。 |
| 分组与边界 | `--section-gap → --size200`，`--inset → --size240`，`--page-edge` 与 `--gutter → --size320`，`--stage-inset → --size400` | 上下两组之间 20px，卡片内边距 24px，主体边距与栏距 32px，桌面主体上方留 40px。换栏时由媒体查询重映射。 |
| 尺寸 | `--target` 44px，`--icon` 18px，`--corner` 10px，`--panel-corner` 18px | 采用 Fluent Web 触控建议，其他数值由项目决定。图标按钮至少 44 × 44px，主要匹配入口至少高 52px。 |
| 标题与正文 | `--title` 700 24/30px，`--heading` 650 16/24px，`--body` 400 16/24px | 项目决定。主标题用 `--display` 衬线字族，阿语有单独回退。正文用 `--sans`。≤900px 时主标题为 700 20/26px。 |
| 标签和补充信息 | `--label` 600 14/20px，`--secondary` 400 14/21px，`--caption` 500 13/19.5px | 项目决定。按钮优先保留完整文字，手数与计时使用等宽数字。 |
| 前景与表面 | `--ink` #1c302e / #f1f4ee，`--muted` #5b6b68 / #aec1be，`--panel` #fffefa / #1c2c2e，`--bg` #f6f5ef / #121e20 | 项目决定。带图的说明、手数、页脚改用 `--on-art` #374f4a / #daebe6。 |
| 操作状态 | `--accent` #116655 / #8ddabd，`--accent-ink` #fff / #0d2c25，`--danger` #aa3829 / #ffb6a5，`--focus` #077568 / #8df5d1 | 项目决定。实色主操作与描边次操作区分，危险动作有文字和图标，焦点轮廓独立于选中状态。 |
| 棋盘 | `--board-line` #704417 / #382209，`--board-text` #5b3815 / #180f07，`--last-move` #cb3824 | 项目决定。两张本地生成的装饰图 `wood.webp`、`landscape.webp` 合计 147,008 字节。落点、棋子、网格和坐标由 DOM 与 SVG 绘制，图像不参与命中判定。 |

### 棋盘、方向与输入

- `GomokuBoard` 以 15 × 15 个直接可点的按钮承载原有坐标。`BoardLines` 使用同一几何，交叉点与星位落在单元中心。末手有圆点和 `aria-current`，键盘焦点有可见轮廓。沿用原有胜负判断、先后手和房间权限。
- 阿语外壳用 RTL，棋盘、行列标记、房间码与棋谱保持 LTR。A1 始终在左上，O15 始终在右下。键盘从可下的中心点或相邻点进入，方向键、Home、End 移动，Enter 或空格落子。Tab 可直接离开棋盘。观战、对手回合、AI 搜索和回放时保留原有锁定条件。
- 交叉点是普通按钮尺寸的例外。390px 中文页实测每格 22.08px，360px 阿语页为 20.11px。扩大单格会覆盖邻格。保留浏览器缩放、横屏滚动和键盘路径，真机误触仍需单独验收。
- `InteractionConfirmation` 使用原生 `dialog`。等待决定时 Tab 在两项操作间循环，Escape 返回原控件。离房提交中防止重复操作，超时后显示本地化错误并恢复选择。语言菜单不改写聊天室输入焦点。切换账号会清空密码与令牌表单。

## 组件与成本

沿用 Next.js 16.2.9、React 19.2.7、Socket.IO 4.8.3 与 `lucide-react` 0.468.0。没有增加运行或开发依赖，`package.json` 与锁文件保持原样。根据现有功能检查了以下候选的使用边界。

| 场景 | 采用的实现与取舍 |
| --- | --- |
| 错误、成功、等待确认 | 原有行内状态、`role="alert"` 和原生对话框能保留上下文，无需 [Sonner](https://github.com/emilkowalski/sonner) 通知队列。语言切换用 `details` 和有上限的链接列表，无需 [Floating UI](https://github.com/floating-ui/floating-ui)。 |
| 加入、登录、搜索 | 表单支持粘贴链接与多种标识，保留单个输入框和 Enter 提交。这里的输入包括公开标识和完整 URL，未采用 [Input OTP](https://github.com/guilhermerodz/input-otp)。检索已有提交入口，无需 [cmdk](https://github.com/dip/cmdk)。 |
| 计时、历史和回放 | 原生整数与等宽数字同步显示服务端时限，保留逐步按钮和 `range`。无数字插值、轮播或拖排需求，未引入 [NumberFlow](https://github.com/barvian/number-flow)、[Embla Carousel](https://github.com/davidjerleke/embla-carousel)、[dnd kit](https://github.com/clauderic/dnd-kit)。 |
| 榜单、记录、反馈 | 原有分页、身份筛选与服务端排序足够。保留 SGF 下载和文字反馈，当前没有多列分析、日期选择或文件上传流程，未引入 [TanStack Table](https://github.com/TanStack/table)、[DayPicker](https://github.com/gpbl/react-day-picker)、[React Dropzone](https://github.com/react-dropzone/react-dropzone)。 |

## 实际渲染验收

基线为 `b7b44b9`，界面取自 `b353861`，之后只更新烟测和文档。以下文件名相对私有验收包根目录。检查时运行 `npm run build`，由 `src/server/online-server.ts` 在 `127.0.0.1` 启动 Next.js 和 Socket.IO。账号、访客会话、对局记录和反馈均指向每次测试新建的临时目录。脚本参数中的 origin 必须显式指定为该实例，避免调用默认公共站点。

对照组为 Chromium 156、100% 缩放、CSS 像素采样。常规棋局按 `H8 I8 H7 H9 I7 J6 G8 G9 F9 G7 H6` 落子。另测空棋盘、新会话首手、昵称 Mika、无公开房、非公开列出房和反馈。`before/sizes.json` 与 `after/sizes.json` 记录同名画面的 `x, y, width, height, gap`。桌面和移动端的对照图来自同一套操作脚本。

| 场景 | 截图 | 观察结果 |
| --- | --- | --- |
| 中文本地，1440 × 900 | `before/wide-play.png`、`after/wide-play.png` | 棋盘与侧栏顶边同为 120px。棋盘宽 688px，侧栏宽 320px，间距 32px。 |
| 英文本地，1280 × 720 | `before/laptop-play.png`、`after/laptop-play.png` | 棋盘下边缘由 759px 移至 644px，最后一行与坐标完整显示。 |
| 中文人机，390 × 844 | `before/phone-ai.png`、`after/phone-ai.png` | 棋盘上边缘从 548.81px 移至 206.50px，操作区到 632.50px。设置在其下，仍可滚动到全部难度。 |
| 新会话人机，1280 × 720 | `before/laptop-ai-first.png`、`after/laptop-ai-first.png` | 首手 H8 后 5 秒，原版只有 1 子且 0 点可下。修复后 2 子、223 点可下。 |
| 中文联机大厅 | `after/wide-lobby.png`、`after/phone-friends.png` | 宽屏列表与身份区同顶，窄屏展开好友面板后依次可达创建、粘贴和加入。 |
| 法语换栏，900 × 900 和 901 × 900 | `routes/chromium/boundary-900x900.png`、`routes/chromium/boundary-901x900.png` | 前者纵排，状态与棋盘同宽 596px。后者棋盘 525px、栏距 24px、侧栏 304px。保留全部 11 手。 |
| 中文对局与阿语暗色同桌 | `routes/chromium/live-laptop.png`、`routes/chromium/live-rtl.png` | 1280 × 720 的操作栏下边缘为 692px。390 × 844 的阿语外壳反向，H6 末手与 11 手顺序保持一致。 |
| 公开资料与回放 | `routes/chromium/profile-541.png`、`routes/chromium/profile-540.png` | 两侧统计栏由 3 列改为 2 列，记录卡由并排改为单列。回放停在第 11 手，下载 SGF 的前两手与实盘相同。 |

### 复查方法与限制

- 三种 Linux 浏览器检查 42 组视口、6 种语言和本地、人机、大厅、注册、牌桌、反馈 6 个状态。检查整个页面的横向溢出、主要区域重叠、操作词被截断、点击目标和棋盘方向。`routes/chromium/` 含窄屏、1023/1024、1151/1152、1247/1248、低高度和横屏样本。
- 棋盘测试用 `elementFromPoint` 检查可视交叉点，再实点四角、中心和相邻点。用真实 Worker 检查 AI 倒计时。三个独立浏览器上下文分别扮演对局双方与观战者，覆盖限时悔棋、复盘和再战。超时刷新仅请求现有服务端快照。
- 901px 法语记录面板曾露出半行。修复后按完整行显示，检查 100%、150%、200% 根字号，以及手动上翻、到达底部与连续变更窗口。缩放与低矮横屏可纵向滚动，不能承诺极端尺寸下所有内容均位于首屏。
- axe-core 4.12.1 扫描 84 个状态。为广告预留位和桌面操作组补上支持命名的角色。工具不能完全判定带插图的前景对比度，另用合成背景取样。西语人机说明由 4.36∶1 提高到 6.87∶1，法语窄屏页脚由 4.23∶1 提高到 6.67∶1。仅表示已测区域，未完成读屏软件或全站无障碍认证。
- 触控、视口、旋转和双指缩放均为浏览器模拟。没有在两台独立 Windows 电脑、真实手机 Chrome 或 Safari、真实移动网络上验证。公共测试与发布条件见 [M3 验收计划](docs/M3_PUBLIC_TEST_PLAN.md)，本次未接触公共服务。
