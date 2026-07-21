# 星禾 AI 工作台（Starlume AI）· 项目全局分析报告

> 阶段：**第一阶段 · 项目全面分析**（Starlume AI 全局 redesign 的前置交付物）
> 原名：NovelCraft Personal Studio｜代号：design-engine-starlume-platform
> 编制：需求发现分析师 许明需（discovery-analyst）
> 数据基准：真实代码审计 + 产品 UI/UX 需求书 + 仓库既有文档
> 引用既有文档：
> - `docs/starlume-ui-redesign-architecture.md`（架构师高见远，F1–F9 发现 + T1–T5 任务）
> - `docs/xinghe-specs/TECH_DEBT.md`（9 项技术债登记）
> - `PROJECT_PROGRESS.md`（真实进度与四档状态口径）
> - `AGENTS.md`（AI 开发边界与交付真实性规范）
> - `DESIGN.md` / `tokens.css`（已锁定的 Apple 极简设计令牌）

---

## 一、项目概况

### 1.1 产品定位
Starlume AI（星禾 AI 工作台）是一个面向**长篇小说 / 网文创作者**的 AI 创作工作空间：覆盖"选题扫榜 → 灵感策划 → 大纲/设定 → 章节写作 → 质量审核 → 多平台发布/出海"的完整创作链路，并内置热点追踪、Agent/Skill 编排、知识库与成本治理。它既不是纯 CMS，也不是传统后台管理系统，而是**类 ChatGPT / Claude / Notion / Linear 的 AI 工作空间**。

### 1.2 当前版本
- 应用版本号：`2.2.0`（对齐需求基线 V2.2）。
- 后端测试基线：`pytest` 565 passed / 9 skipped（本地需 `NOVELCRAFT_TEST_REDIS_URL`）。
- 前端构建：`npm run build` 通过（仅 Vite 既有警告）。
- 大量功能状态为 **🧪 待验收**（后端已接线，但真实 Provider / 长周期 / 平台回执证据尚未补齐），严禁以 ✅ 冒领。

### 1.3 技术栈
| 层 | 技术 | 现状 |
|----|------|------|
| 前端 | React 19 + Vite + TypeScript | 无路由、无状态管理库、无真实 UI 组件库 |
| 后端 | FastAPI 0.139 + PostgreSQL 16 + pgvector + Celery + Redis | 约 195+ 路由，安全基线好 |
| 编辑器 | TipTap 富文本 | 真实可用，含 7 维质量评分 / deai 管线 |
| 图标 | lucide-react | 唯一正规组件库 |
| 部署 | Docker + systemd + Nginx | VPS 单实例，B4 无 TLS 仍开放 |

### 1.4 核心判断（全报告立论基础）
> **后端相当完整，前端严重欠账。**
> 后端已落地 42 张真实数据表、约 195+ 路由、JWT/CSRF 安全基线、Fernet 凭据加密、显式失败语义（热点/采集失败返回 502 而非空 200）。但前端存在**无路由、无状态管理、UI 组件库空壳、两套 CSS 冲突、27 项导航含 14 个写死假页面、硬编码真实凭据**等重大欠账。
> 因此本次 redesign 的性质不是"从零造功能"，而是：**接通真实后端 + 重建前端架构 + 重写/新建缺失页 + 统一设计系统 + 品牌与体验升级**，且必须 100% 保留既有后端能力（禁止删功能、禁止假功能）。

---

## 二、项目架构

> 既有 `docs/starlume-ui-redesign-architecture.md` 已给出"原型→代码"映射与改版任务清单，本节的架构描述与之互补，并补充数据库与部署架构。

### 2.1 前端架构（欠账集中区）
- **无路由层**：`App.tsx` 用 `tab` 字符串状态切换视图，无 URL、无深链、无移动端路由能力；全局状态（versions / review / narrative / aiCalls 等）全堆在 `App.tsx` 约 561 行。
- **无状态管理**：无 Redux/Zustand/Context 体系，跨页数据靠 props 透传；部分组件忽略 props 改用手写假数据，浪费后端集成。
- **UI 组件库空壳**：`components/ui/index.tsx` 导出全是 `return p.children` 空壳，无真实 Button/Card/Badge 实现。
- **两套 CSS 并存冲突**：`styles.css`（legacy + "V3" 块）与 `styles/prototype.css`（同名类）冲突；`main.tsx` 只导入 `styles.css`，**`prototype.css` 从未被导入**（F1/F2/F3）。
- **图标/编辑器**：仅 lucide-react + tiptap + 原生 fetch，未封装统一请求层。

### 2.2 后端架构（相当完整）
- FastAPI 0.139，**实测约 195+ 路由**（README 称 129 已过时）。
- 安全基线：**JWT Bearer + Refresh Cookie + CSRF 双提交**；平台凭据 Fernet 加密不回显；BYOK 仅经 Header；热点/采集失败显式 502。
- 响应信封**三套并存**：`{data,code}` int code / 裸 dict / 字符串 `"SUCCESS"`；SSE 两套格式——需统一为 `{code,message,data}`（原型已对齐）。
- AI Engine 未完全统一：`engine/chat` 绕过 `gateway`，造成成本统计盲区（TECH_DEBT TD-006）。
- agents / skills / modules 多为**声明式**：注册表已落库但缺独立执行体，真实编排待验收（状态 🧪）。
- 既有 `docs/xinghe-specs/` 含 ARCHITECTURE / API_SPEC / DATABASE_SCHEMA / SPEC_V5 / TECH_DEBT，可作为后端契约权威来源。

### 2.3 数据库架构（42 张真实表）
PostgreSQL 16 + pgvector，共 42 张表，覆盖：
- 用户与协作：`users / projects / project_members`
- 内容与创作：`contents`（novel-chapter 树）/ `versions / workflow_runs / run_nodes / audit_logs / generation_batches`
- 知识：`knowledge_items / knowledge_vectors`
- 扫榜与选题：`ranking_* / topic_candidates / market_analyses`
- 智能体与技能：`agents / agent_runs / agent_run_steps / skills / skill_installations / skill_executions`
- 规划与叙事：`plans / foreshadowings / arcs / entity_states / timeline_events / derivations`
- 计费与治理：`subscriptions / budgets / ai_calls / model_routes / prompts / settings / platform_accounts / publish_records / published_posts / schedules / reviews`
- 合规与运维：`sensitive_words / metrics / operation_logs / account_trackings`
> 结论：数据模型已能支撑全部宣称功能，**前端缺入口 ≠ 后端缺能力**。

### 2.4 部署架构
- Docker 组合：`api / worker / beat / frontend`，PG16 + Redis 持久卷。
- Nginx 反代 `/api` 直连；**B4 仍为开放 Nginx 无 TLS**（需域名/证书决策）。
- 监控缺 Prometheus/Grafana（TECH_DEBT TD-007）。
- 备份：`pg_dump` 每日 sidecar + 7 份保留（第四轮整改已落地）。

---

## 三、模块分析（标注各模块前后端真实状态）

> 状态口径（遵循 `AGENTS.md` / `PROJECT_PROGRESS.md`）：
> ✅ 真实且已验收｜🧪 已接线 / 声明式，待真实 Provider 或长周期验收｜⚠️ 前端存在但为假/占位/接错｜❌ 前端缺失

### 3.1 小说系统（novel）
- **后端**：完整。项目/章节树、版本、审阅（7 维）、伏笔、人物弧线、时间线、事实链、实体状态、衍生关系均有表与端点。
- **前端**：`BookLibrary`（真实，7 项行菜单）、`Editor`（真实，但用 v1 类外壳）、`Review`（已接 `/novels/{id}/narrative` 真实数据）、`Progress`（⚠️ 写死假/静态）、`VersionTree`（⚠️ 假页面）、`ForeshadowingBoard`（⚠️ 假页面）。
- **判断**：后端强、前端半真半假，需把假页接回真实端点。

### 3.2 扫榜系统（ranking）
- **后端**：`RankingCenter` 11 端点；采集 adapter 真实（纵横官方页 T3 通过，番茄/起点失败显式化）；`ten_layer_analysis.py`（793 行）+ `/ranking/analyze`；采集工件导入 + 低置信人工确认门禁。
- **前端**：`RankingCenter` 真实可用；AI 十层分析 🧪 待真实 Provider 验收。
- **判断**：前后端基本对齐，AI 分析为 🧪 待验收。

### 3.3 热点系统（hotspot）
- **后端**：`hotspots.py` 采集 + `articles` CRUD；8 平台 fallback；`hm_content` 4 个真实 AI 端点（平台匹配/标题变体/视频脚本/素材建议）+ 选题工具箱；历史归档回填（无源 502 不伪造）。
- **前端**：`HotspotDashboard` ⚠️ 为 `.coming` 占位遮罩页，无真实内容生成/文库入口。
- **判断**：后端中等完整，**前端几乎全假**，需新建真实热点中心。

### 3.4 编辑器（editor）
- **后端**：AI 编辑（`ai_edit` 版本分支）、纯文本 SSE、7 维质量评分、deai 管线、3s 防抖自动保存。
- **前端**：`Editor.tsx` 真实，但外壳用 v1 类（`.editor-pro`），缺规范要求的右侧会话式 AI 面板（F6）。
- **判断**：真实可用，需改为三栏 + AI 面板并迁移新设计。

### 3.5 AI 系统（AI engine / gateway）
- **后端**：`gateway` 统一入口 + `engine/chat` 旁路；`model_routes` / `prompts` 注册表；BYOK 经 Header；成本经 `ai_calls` 记账。
- **前端**：`AIChat` 真实；AI 设置（API Key/模型/参数/Token 限制/成本控制）部分可视化。
- **判断**：`engine/chat` 旁路致成本统计盲区（TD-006），需统一入口。

### 3.6 平台能力：agents · skills · modules
- **后端**：注册表已落库（`agents / skills / agent_runs / skill_executions / skill_installations`），但多为**声明式**——缺独立执行体，真实编排待验收（🧪）。
- **前端**：`AgentConsole`（已改 `/agents/status` 真实聚合，原为硬编码"模拟"）、`Marketplace`（⚠️ 调 `/modules` 而后端是 `/api/v1/modules`，永远空）、`Plugins`（只读）。
- **判断**：**声明式待验收**——UI 必须给出入口但明确标注"待验收"，禁止呈现为已完成功能。

### 3.7 计费与权限（billing / permissions）
- **后端**：`subscriptions / budgets / model_routes`；`/admin/settings`（已降为 `require_admin_reads`）；`NOVELCRAFT_ADMIN_EMAILS` 权限收紧。
- **前端**：`Billing`（真实，3 端点）、`Settings`（真实，15 端点，但全用 v1 类需迁移）、`Costs`（⚠️ 写死假页面）。
- **判断**：后端中等完整，前端 `Costs` 为假，真实成本需接 `/admin/budgets` + `/admin/model-routes`。

---

## 四、代码质量分析

> 基于审计发现（前端 Q1–Q11 类问题）+ 架构文档 F1–F9 + `PROJECT_PROGRESS` 治理记录。

### 4.1 重复代码
- 响应封装 `ok()` 历史上多处重复定义（TD-004）；虽有 `authz.py` 收敛，仍需全仓确认。
- `prototype.css` 与 `styles.css` 同名类重复（组件层双份），属样式重复。
- 预算/日报/翻译等曾存在四组重复路由（第三轮整改已清理）。

### 4.2 架构问题（高优先级）
- **无路由 / 状态集中**（`App.tsx` 561 行堆全局）：不可深链、不可移动端、不可并行开发。
- **两套 CSS 冲突且新设计未生效**（F1/F2/F3）：`prototype.css` 引 `--bg/--primary/--text-1/--cyan` 但工程从未定义，导入后也拿不到色值。
- **组件库空壳**：`components/ui/index.tsx` 全 `return p.children`，无复用组件，每页散写样式。
- **前端接错后端**：Marketplace 调 `/modules`（应为 `/api/v1/modules` 恒空）；AgentConsole 读 `r.items`（后端返回 `{agents,count}` 列表恒空）。

### 4.3 耦合与一致性
- 响应信封三套、SSE 两套：前端需写兼容分支，易错。
- 部分组件忽略 props 改手写假数据：后端集成被浪费（审计原文）。
- `App.tsx` 已加载 `versions/review/narrative/aiCalls` 但部分组件不消费：数据链路断裂。

### 4.4 性能
- 主 chunk 曾 702KB（第四轮整改已分包至 281KB，消除 >500KB 警告）。
- 前端轮询未收敛（修复 3：run 终态停止 2s 轮询）。
- 成本追踪曾白屏（已修，读 `response.data` + 数组保护）。

### 4.5 安全（既有基线好，仍有开放项）
- ✅ JWT Bearer + Refresh Cookie + CSRF 双提交；Fernet 凭据加密不回显；BYOK 仅 Header。
- 🔴 **`LoginPage.tsx:5-6` 硬编码真实格式凭据**（高危，redesign 必须移除）。
- 🟠 B4 Nginx 无 TLS（需域名/证书决策）。
- 🟠 部分 Provider 失败曾静默空成功（已整改为显式失败/502）。

---

## 五、当前 UI 分析（逐条带证据）

| # | 问题 | 证据 | 影响 |
|---|------|------|------|
| U1 | 无路由、纯 tab 切换 | `App.tsx` 561 行全局状态，无 URL | 不可深链、移动端无法做、刷新丢失上下文 |
| U2 | 两套 CSS 并存冲突 | `styles.css` + `styles/prototype.css` 同名类 | 视觉不一致、维护双套 |
| U3 | 新设计未生效 | `main.tsx` 只 `import "./styles.css"`，`prototype.css` 从未导入（F2） | 新组件类全部拿不到色值（F3） |
| U4 | 导航 27 项、id 错配/不可达 | `Layout.tsx` nav id 与 `App.tsx` 路由不匹配（F4）；"概览" nav=`dashboard`→`WorkspaceDashboard`，`Overview` 无 nav 可达（F5） | 点入口渲染空白或错页 |
| U5 | 14 个写死假页面 | Costs/DagEditor/KnowledgeBrowser/Prompts/PublishDashboard/Studio/FanoutMatrix/VersionTree/Review/ForeshadowingBoard/HotspotDashboard/Overview/WorkspaceDashboard/Progress 多为占位/coming-soon/静态 | 用户看到"功能"但无真实数据，违反"禁假功能" |
| U6 | 组件库空壳 | `components/ui/index.tsx` 全 `return p.children` | 无复用、样式散落 |
| U7 | 编辑器用 v1 类非三栏 | `App.tsx:516` 用 `.editor-pro` 非 `.editor`(240/1fr/320)（F6） | 缺右侧会话式 AI 面板 |
| U8 | 3 页仍用 v1 类 | `Settings`/`AgentConsole`/`Marketplace` 混用旧类（F7） | 视觉未统一 |
| U9 | 三套品牌名 + 硬编码凭据 | 代码 `Starlume AI`/`星禾AI`/`NovelCraft` 并存；`LoginPage.tsx:5-6` 硬编码真实凭据 | 品牌混乱 + 高危泄露 |
| U10 | 设计方向偏差 | 当前暗色霓虹（`#0B0F19`+`#22D3EE`+玻璃拟态发光）ERP 风 | 与需求"AI 工作空间极简风、禁传统后台"相悖 |
| U11 | 移动端响应式缺失 | TD-008；部分页手机端错乱 | 移动端不可用 |
| U12 | 三屏关系混乱 | 概览/工作台/Workspace 关系不清，`workspace` tab 是 stub（TD-003） | 用户困惑导航结构 |

---

## 六、技术债分析

> 整合 `docs/xinghe-specs/TECH_DEBT.md`（TD-001…TD-008）与本次审计发现，统一为"问题 / 影响 / 优先级 / 解决方案"。

| 编号 | 问题 | 影响 | 优先级 | 解决方案 |
|------|------|------|:--:|----------|
| TD-001 | 旧 CSS 类名未对齐 Token，双套样式并存 | 视觉不一致、维护成本 | P2 | 迁移到统一 Token，删除 `styles.css` 别名层 |
| TD-002 | 工作台首页 mock 占位、数据不全 | 首页非真实数据驱动 | P2 | 接真实 API（projects/最近小说/Agent 状态） |
| TD-003 | 概览/工作台/Workspace 三屏关系混乱 | 导航困惑 | P3 | 合并为"控制台 + 数据概览"，移除冗余 stub |
| TD-004 | `ok()` 多处重复定义风险 | 返回格式不一致 | P2 | 全仓确认仅 `authz.py` 一处 |
| TD-005 | `config.py` 含 deprecated 配置项 | 配置混乱 | P3 | 确认无引用后删除/迁库 |
| TD-006 | AI 调用分散、未统一到 AI Engine | 成本统计盲区 | **P1** | 建 engine 统一入口，迁移调用点 |
| TD-007 | 缺 Prometheus/Grafana 监控 | 生产问题滞后 | P3 | Phase 2 加入监控栈 |
| TD-008 | 移动端响应式不完善 | 移动体验差 | P2 | 按 UI_UX_GUIDE 做响应式适配 |
| QF-01 | 无路由层、状态堆 `App.tsx` | 不可深链/移动端/并行开发 | **P0** | 引入 React Router + 状态管理 |
| QF-02 | `prototype.css` 未导入 + 引未定义 Token（F1/F2/F3） | 新设计完全不生效 | **P0** | 以 `tokens.css` 为唯一源，导入并去 `--cyan` |
| QF-03 | 14 个写死假页面、接错后端（Marketplace/AgentConsole） | 假功能、空列表 | **P0** | 逐页接回真实端点，移除假数据 |
| QF-04 | 组件库空壳 `ui/index.tsx` | 无复用、样式散落 | P1 | 抽取真实组件（Button/Card/Badge/Stat…） |
| QF-05 | `LoginPage.tsx:5-6` 硬编码真实凭据 | 高危泄露 | **P0** | 立即移除硬编码，改登录表单 |
| QF-06 | 品牌三套并存 | 品牌混乱 | P1 | 统一为 "Starlume AI"（星禾AI工作台） |
| QF-07 | 响应信封三套 / SSE 两套 | 前端兼容分支易错 | P2 | 统一为 `{code,message,data}` + 单一 SSE 格式 |

> 既有债务 9 项 / 约 6.5 周；叠加前端 QF 系列后，redesign 第一阶段应优先清偿 P0（QF-01/02/03/05）与 P1（TD-006/QF-04/06）。

---

## 七、对 redesign 的关键启示

### 7.1 功能不丢失清单（后端有、前端必须保留并接真）
以下能力后端已存在，redesign **禁止删除、禁止假化**，每个都要有真实 UI 入口：
1. 扫榜（采集/快照/十层分析/选题/成书）
2. 书库（检索/筛选/排序/目录导入/导出 TXT/MD/删除）
3. 编辑器 AI（续写/改写/7 维评分/纯文本 SSE）
4. 运行流（workflow_runs / run_nodes / 状态机）
5. 知识库（knowledge_items / vectors 检索）
6. 热点（采集/分析/内容生成/文库/历史回填）
7. 发布（状态机/指标回流）
8. 出海（translate/localize/合规/真实项目血缘）
9. 统计（真实 `/stats/overview`）
10. 审核（7 维/时间线/弧线真实数据）
11. 版本树（真实 project_id）
12. 伏笔看板
13. 成本追踪（真实 `/admin/budgets` + `/admin/model-routes`）
14. 协作（真实 `/collaboration/*`）
15. 计费/订阅
16. 设置（AI/账户/工作空间/权限/插件/备份/通知）
17. Admin（budgets/model-routes/prompts/providers）
18. Skill / Agent（声明式待验收，需入口但标注状态）
19. 模块市场（需修正 `/modules`→`/api/v1/modules`）
20. AI 对话（Copilot）
21. ShortStory（短篇真实落库）
22. 视频脚本（hm_content 真实端点）
23. 多平台分发（Fanout，Provider 失败不冒充成功）

### 7.2 要"接回真实后端"的（前端假/缺，后端有）
知识库、热点中心、发布、出海、统计、创作进度、版本树、审阅、成本追踪、内容工作室、多平台分发、伏笔、DAG、Prompt、模块市场（修端点）、Agent 中心（接 `/agents/status`）、协作（修 404 路径）。

### 7.3 要"重写"的
- `Settings` / `AgentConsole` / `Marketplace`：从 v1 类迁移到新设计，并修正接错端点。
- `Editor` 外壳：v1 三栏 → 规范 `.editor`(240/1fr/320) + 右侧 AI 面板。
- `LoginPage`：移除硬编码凭据，统一品牌。
- 导航/路由层：`App.tsx` tab 切换 → React Router + 统一 Layout，修正 6 个 id 错配与不可达页。

### 7.4 要"新建"的
- `Inspiration`（灵感创作，规范 3.3，导航已引用但组件缺失）——架构文档已建，redesign 接入。
- 全局 `Toast` 机制（F 缺，当前仅类存在）。
- 真实 UI 组件库（替换 `ui/index.tsx` 空壳：Button/Card/Badge/StatCard/Pager/RowActionMenu/Stepper/AiPanel/PageHeader）。
- **AI 助手 Copilot**（对话 + 文件 + 图片 + 项目上下文 + 调 Agent/Skill）——需求书新能力。
- **App Center 外壳**（类 App Store 的模块入口）——需求书新能力。
- **移动端**（底部导航 + 快速操作）——需求书新能力。

### 7.5 设计方向（已锁定，非开放问题）
- 设计系统以 `DESIGN.md` / `tokens.css` 为准：**Modern Minimal（Apple 官网式极简）**，浅色优先、暗色为可选开关；主强调唯一 `#0071E3`，品牌靛蓝 `#6366F1` 降级为点缀；**删除霓虹 `#22D3EE`、去 backdrop-filter 发光**。
- 既有的 `prototype.css` 类层（`.login-*`/`.sidebar`/`.editor`/`.ai-chat`…）可复用，但需把 `--cyan` 等霓虹引用重新指向新 Token，并以 `tokens.css` 为唯一色值源。
- 已存在 `starlume-prototype.html`（6 屏 SPA，基于新令牌）可作为第一阶段原型基线，redesign 在其上扩展，而非从零。

> 结论：第一阶段 redesign 的 80% 价值在"接通真实后端 + 重建前端架构（路由/状态/组件库）+ 统一 Apple 极简设计系统 + 补缺失页（Copilot/App Center/移动端）"，逐页 CSS 重写占比低。
