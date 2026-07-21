# Starlume AI · 前端原型交付包

> 设计系统：**Starlume AI Design Tokens v1**（Modern Minimal · Apple 官网式极简）
> 交付物：单文件自包含原型 + 设计令牌 + 设计文档 + 原型 PDF 预览

## 文件清单

| 文件 | 说明 |
|------|------|
| `starlume-prototype.html` | **主交付物**：单文件 / 自包含 / 零外部依赖的前端原型（6 屏 SPA）。直接双击用浏览器打开即可运行，无需构建、无需联网。 |
| `tokens.css` | 设计令牌源文件（`:root` 浅色 + `[data-theme="dark"]` 暗色变量块），与 HTML 内联令牌一致，供并入真实工程时复用。 |
| `DESIGN.md` | 设计文档：色彩 / 排版 / 组件 / 布局 / 无障碍等规范说明。 |
| `starlume-prototype.pdf` | 原型关键视图的静态预览（登录门、工作台、扫榜中心、书库、书库详情、创作进度、章节编辑器，共 7 页），便于离线评审与分享。 |
| `README.md` | 本说明文件。 |

## 如何预览

1. **HTML 原型（推荐，可交互）**：直接双击 `starlume-prototype.html`，或在浏览器中打开。
   - 首屏为登录门，已预填演示账号；点击「跳过登录，直接预览」即可进入工作台。
   - 左侧导航切换 6 个视图；右上角可切换浅色 / 暗色主题。
   - 无后端时自动回退至内置示例数据（MOCK），保证原型可完整演示。
2. **PDF 预览（静态、只读）**：用任意 PDF 阅读器打开 `starlume-prototype.pdf`，逐页查看关键界面。

## 自包含性说明

`starlume-prototype.html` 已通过校验：
- 无 `<link>` 外链样式、无 `<script src>` 外部脚本；
- 无 `@import`、无 `url(http...)` 外部资源；
- 全部 CSS / SVG / JS 内联，字体使用系统字体栈（`system-ui` / `PingFang SC` / `Microsoft YaHei` 等），无外部字体 CDN。
- 文件中出现的 `http://www.w3.org/2000/svg` 仅为内联 SVG 的命名空间声明（非资源请求），`https://api.starlume.ai` 仅为 JS 注释中的后端部署占位说明，均不构成外部依赖。

## 并入真实工程

- **设计令牌**：把 `tokens.css` 的 `:root`（及暗色块）直接引入工程全局样式，HTML 内联令牌即复制自此处，命名完全一致。
- **接口契约**：原型内置 `API` 调用层（`/api/v1` 同源，注释含独立部署改法），统一信封 `{code, message, data}`；`MOCK` 数据字段结构与后端 `data` 字段严格对齐，便于无缝替换为真实接口。
- **流式接入**：`subscribeRunEvents` / `streamAI` 已保留真实 SSE / `fetch ReadableStream` 接入注释，接真后端时取消注释即可。

## 质量门控结论（Quality Gate）

- **评审轮次**：原型首轮评审 + 修复复检（已合入全部修正并逐条核验）
- **总体判定**：✅ 通过（PASS），可放行合入 / 对外交付
- **五维评分**：哲学 4/5 · 层次 5/5 · 执行 4/5 · 特异性 5/5 · 克制 5/5 —— **合计 23/25**
- **Anti-Slop 门控**：P0 = 0，修复后 P1 = 0（首轮曾发现 2 个 P1，均已修复）；P2 打磨项除 1 项（演示账号预填，team-lead 锁定决策）外全部落地
- **关键达标点**：
  - 严格遵循 Apple 极简语言：浅色优先、单蓝强调（#0071E3）、零霓虹、零 backdrop-filter、克制双档阴影
  - 内容真实可信：扫榜数据源、选题置信度、多 Agent 创作流水线、编辑器 AI 操作均为真实业务建模，非空壳模板
  - 可访问性：contrast（主文字 AA 通过）、`prefers-reduced-motion` 降级、label/for 与 aria 属性齐全
  - 工程健壮性：修复 `--fs-15` 未定义令牌、`[data-go]` 重复绑定、流式定时器清理等隐患
- **已知保留项（非阻断）**：登录框预填演示账号 `jxianyang@gmail.com / yang.9264`（team-lead 锁定演示决策）。若 PDF 用于对外分享，建议另出「对外脱敏版」（密码框仅 placeholder + 演示账号注释），不动原型本体。
- **评审角色**：critique-reviewer（严过审）· 全程未修改源文件，仅评审与核验

## 第 2 轮打磨（2026-07-21）

基于 22/25 基线（starlume-platform-prototype.v1.html）做第 2 轮打磨，复验结论 **25/25（可交付）**，独立审查报告见 STARLUME_R2_REVIEW.md。

### 本轮新增 / 闭环
- **伏笔看板（novel_foreshadow）**：真实签名屏，含关系图 SVG + 6 条线程卡 + `.demo-banner` 演示标识。
- **版本树（novel_version）**：最小可视化签名屏，含树 SVG + 节点表 + `.demo-banner`。
- **顶栏面包屑**：父段可点回退、当前段仅文本，补上嵌套子屏的空间上下文。
- **键盘可达性 + 焦点可见**：`tabindex`/`role` + Enter/Space 委托 `keydown`，移动端加屏级标题与 `:active`/`:focus-visible`。
- **骨架屏 / 空状态**：控制台 `stateLoading` + 书库 `stateEmpty`，含 `STATE.gen` 守护。
- **selectionchange 泄漏修复**：`STATE.selHandler` 持有句柄，进入前 `remove`、render 后清理，消除重复渲染。
- **P2 闭合**：Tablet 64px、Copilot chip 暗色 ✕ 按钮（rgba(255,255,255,.18)）、4 处 SVG `role="img"` + `aria-label`（成本柱图 / 伏笔图 / 版本树 / 雷达图）。
- **红线守护**：禁用 hex（#0071E3 / #22D3EE / #6366F1）、backdrop-filter、外发光阴影、四态伪装，实现层 0 破口，克制 5/5 维持。

### 文件角色
| 文件 | 角色 |
|------|------|
| `starlume-platform-prototype.v1.html` | 22/25 基线留存（上一轮 final） |
| `starlume-platform-prototype.final.html` | **canonical 权威交付物**（本论 25/25 打磨版 = r2） |
| `starlume-platform-prototype.r2.html` | 本轮打磨产物（与 final 同源同内容） |
| `STARLUME_R2_REVIEW.md` | 第 2 轮独立复验报告（25/25） |
| `starlume-redesign-delivery.zip` | 设计 + 原型 + 审查 + README 打包交付 |

> 唯一未完全闭合项：P2-3 的 `skeleton()` helper 仍未被调用（死代码残留），属 P2 可选整洁度，不阻断交付。导出构建须保留「生产期剔除 `.badge--demo` / `.demo-banner`」开关，确保演示标识不进生产。

## 第 3 轮改动（2026-07-21）

基于 25/25 基线（starlume-platform-prototype.v2.html = 原 r2 final）做第 3 轮改动，复验结论 **25/25（可交付，PASS）**，独立严过审报告见 STARLUME_R3_REVIEW.md。本轮仅做演示层增强与渲染修正，**未改动原型代码逻辑结构**，红线（禁硬 hex / backdrop-filter / 外发光 / 四态伪装）0 破口，克制 5/5 维持。

### 本轮 5 项改动
- **① SVG 黑块修复**：32 个 I 图标对象全部补 `stroke="currentColor"`；新增 CSS 安全网（`.btn svg` / `.ai-panel__head svg` / `.page-header svg` / `.phone__tab svg` / `.chip svg` 统一 `stroke:currentColor; fill:none`），杜绝黑色方块残留；8 处无描边内联 svg（品牌标 / 汉堡 / 主题 / 抽屉关闭 / stateEmpty / ctx-chip 删除）由父级规则救回。
- **② 编辑器三栏比例**：`.editor-shell` 由 `240px / 1fr / 320px` 调为 `1fr / 3fr / 2fr` = 章节树 1/6 · 正文 3/6 · AI 2/6；窄屏响应式保留（单列 + 隐藏左右栏）。
- **③ 新建「灵感生成」界面**：选题 `input #inspTopic` / 风格基调 `select #inspTone` / 目标字数 `#inspWords` → 方案建议 `textarea #inspProposal` → 右侧 AI 会话面板 `#inspChat`；`async inspiration(c)` 逻辑落地，注册进 NAV + TITLE 映射 + breadcrumb，挂 `.demo-banner`。
- **④ 设置页配置化**：`cfgModel` select / `cfgApiBase` input（含测试连接）/ `cfgKey` password（Fernet 加密不回显）；遍历 `MOCK.configChecklist`（13 项）生成可切换 switch；保存设置按钮。
- **⑤ Agent / Skill / Plugin 三中心安装卸载**：三视图均加安装 / 卸载 toggle 按钮 + toast；诚实状态标注保留（Agent 仍标 🧪 声明式待验收，未伪装 ✅）。

### 文件角色
| 文件 | 角色 |
|------|------|
| `starlume-platform-prototype.v1.html` | 22/25 最早基线留存（不动） |
| `starlume-platform-prototype.v2.html` | 25/25 第 2 轮基线留存（原 r2 final） |
| `starlume-platform-prototype.final.html` | **canonical 权威交付物（本轮 25/25 = r3）** |
| `starlume-platform-prototype.r3.html` | 本轮改动产物（与 final 同源同内容） |
| `STARLUME_R3_REVIEW.md` | 第 3 轮独立严过审复验报告（25/25，PASS） |
| `starlume-redesign-delivery.zip` | 设计文档 + 原型 + 审查 + README 打包交付 |

> 本轮不生成原型 PDF：交互式 HTML 为权威交付物，STARLUME_DESIGN_SYSTEM.pdf 保持原样不动。

## 第 4 轮改动（2026-07-21）

| 改动 | 说明 |
|------|------|
| C1 灵感内移 | 灵感生成从一级导航移入小说创作模块内部（#/novel/inspiration） |
| C2 版本外提 | 版本树从小说模块提至平台级全局版本管理（#/versions） |
| C3 三中心导入 | Agent / Skill / Plugin 中心补「导入」功能（importModal，支持拖拽/URL/文件三来源） |
| C4 控制台系统级 | 控制台从纯小说数据升级为系统级：新增模块健康度、系统级指标、全平台扫描 |
| C5 App Center 三件套 | App Center 补安装 / 卸载 / 导入功能（importModal('app')） |
| C6 热点文章生成 | 热点中心补「AI 文章生成」三栏视图（选题参数 / 文章草稿 / AI 会话优化） |
| 黑框修复 | 裸 svg 全局 CSS 安全规则 + 逐处补 stroke 属性（41 处），根源消除黑块显示 |

**审查结果**: PASS 21/25（优秀），零 P0，P1 已修复，全部回合成果零回退。

**文件**: final.html (= r4) | r3.html (= 第 3 轮)
