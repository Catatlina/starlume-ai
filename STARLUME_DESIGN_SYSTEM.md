# Starlume AI（星禾 AI 工作台）· 设计系统规范（融合版 · Phase 2）

> 版本：V2.0 ｜ 阶段：Phase 2 设计系统定稿 ｜ 编制：设计系统专家 彩格调（Cai）
> 状态口径（与 IA 一致）：✅ 真实已验收 ｜ 🧪 声明式/待验收（禁假完成）｜ ⚠️ 前端假/缺需接回 ｜ ❌ 前端缺失待建

---

## 〇、本文件与上游的关系（务必先读）

本文件**取代**上轮 `DESIGN.md`（主色 `#0071E3`）+ `tokens.css`，是 Phase 3 原型构建的**唯一设计源**。

- **保留**：上轮「Apple 式克制方法论」——大量留白、零发光、克制阴影、1px 细描边、Inter 字体、浅色优先、纯黑暗色、去 `backdrop-filter` 模糊。
- **替换**：主强调色由 Apple 蓝 `#0071E3` → **官方品牌靛蓝 `#5B66DB`**（取自项目官方 `xinghe-specs/DESIGN_SYSTEM.md` 的 `--brand-500`）。
- **融合**：补齐官方设计体系的「品牌 50–900 阶、四态状态语义、⌘K 命令面板、Radix/shadcn 思路、暗色近黑中性阶」，使颜色是星禾的、气质是 Apple 的。
- **删除**：霓虹青 `--cyan: #22D3EE` 及其全部发光思路（永久移除）。
- **禁止回归**：纯暗色霓虹风（`#0B0F19` + `#22D3EE` + 玻璃辉光）；传统后台管理 ERP 风（密集表格/菜单堆砌）。

> 设计取向（用户拍板）= **C 融合**：品牌主色采用官方靛蓝 `#5B66DB`，视觉语言采用 Apple 式留白与克制。本规范即对该决策的完整落地。

---

## 一、设计哲学（融合取向）

### 1.1 一句话定位

> **星禾 AI 工作台是一个「类 ChatGPT / Claude / Notion / Linear 的 AI 创作工作空间」，不是 CMS，更不是传统后台。**

产品覆盖「选题扫榜 → 灵感策划 → 大纲/设定 → 章节写作 → 质量审核 → 多平台发布/出海」的完整创作链路，并内置热点追踪、Agent/Skill 编排、知识库与成本治理。

### 1.2 三条设计原则（融合内核）

| 原则 | 来源 | 落地 |
|------|------|------|
| **Color is Starlume, soul is Apple** | 决策 C | 唯一主强调 = 品牌靛蓝 `#5B66DB`；其余全部沿用 Apple 克制气质（留白、零发光、细描边、Inter） |
| **Calm by default, dense where data lives** | 官方 + Apple | 页面级大留白；书库/扫榜/运行记录等数据密集区用紧凑表格（行高 44px，可降 40px 紧凑档），避免 ERP 式密集但保持可扫读 |
| **Status is first-class** | IA 四态口径 | ✅🧪⚠️❌ 四态有独立色板与组件，贯穿全站；演示数据有专属角标，绝不混入真实状态 |

### 1.3 「靛蓝品牌 vs Apple 留白」张力处理（关键决策）

1. **颜色是星禾的**：唯一主强调 = `#5B66DB`（官方 brand-500）。原上轮「双蓝」（Apple 蓝 `#0071E3` 主 + 靛蓝 `#6366F1` 点缀）合并为单蓝——`--primary` 直接等于品牌靛蓝，不再有「主蓝 + 点缀蓝」混用，杜绝多强调色。
2. **气质是 Apple 的**：留白、零发光、克制阴影、1px hairline 细描边、Inter 字体、`data-theme` 暗色切换——原封不动沿用。
3. **密度取中道**：纯 Apple.com 极松、纯官方 Linear 式偏密。本系统在「全局留白 + 数据区密度」上取中——全局用 Apple 大留白；数据密集区用紧凑但可读的表格。
4. **字号用 Apple 阶梯**：正文 16/17px、负字距；不以官方 14px 为根，保证优雅而非工具感。
5. **暗色保留 Apple 方法论**：纯黑 `#000` 画布 + UIKit 阶灰 + 零发光；主色在暗色提亮为 `#7C84EC` 补偿明度（详见 §7）。不回归旧霓虹。

### 1.4 视觉方向坐标

- 5 大视觉学派定位：**Minimal / Light-first / Restrained-elevation / Single-accent / Content-first**，叠加「Calm density」微调。
- 对标基准（取各家所长，不抄任何一家）：Apple（留白/动效/克制）＋ Linear（键盘优先/状态色点/紧凑列表）＋ Notion/Cursor（块编辑/选中即出 AI 浮条）＋ Raycast（⌘K 命令面板）。

### 1.5 禁止的设计语言

- ❌ 传统后台管理 / ERP 风（密集表格、左侧多级树状菜单、纯功能堆叠）。
- ❌ 霓虹发光、玻璃拟态 `backdrop-filter: blur()`、渐变星徽辉光。
- ❌ 多强调色混用；用颜色制造噪音。
- ❌ 把「待验收 🧪 / 需接回 ⚠️ / 缺失 ❌」伪装成「已完成 ✅」。

---

## 二、色彩系统

> 命名策略：**保留上轮 `tokens.css` 的函数式命名**（`--bg / --bg-elev / --text-1 / --primary / --border …`），Phase 3 现有原型可直接消费、零改动；**额外补齐官方 `--brand-*` 50–900 阶**与四态状态色，作为丰富层。两套命名共存、不冲突。

### 2.1 品牌色（Brand / Indigo）— 以 `#5B66DB` 为中心

| Token | HEX（浅/暗同值，品牌恒定） | 用途 |
|-------|------------------------------|------|
| `--brand-50` | `#EEF0FE` | 极浅底（演示区/高亮块） |
| `--brand-100` | `#DCE2FB` | 浅底 / hover |
| `--brand-200` | `#C3CCF8` | 浅底 |
| `--brand-300` | `#9AA4F0` | 弱强调 / 暗色文字强调 |
| `--brand-400` | `#7884E0` | 弱强调 |
| `--brand-500` | **`#5B66DB`** | **品牌主色 / 主按钮 / 激活态（官方 brand-500）** |
| `--brand-600` | `#4A54CF` | 主色按压 |
| `--brand-700` | `#3E48C2` | 深强调 / 链接 visited |
| `--brand-800` | `#353F9E` | 更深 |
| `--brand-900` | `#2A3185` | 最深（仅装饰） |

**函数式主色（Phase 3 默认用这套）**：

```css
/* 浅色 */
--primary: #5B66DB;          /* = brand-500，唯一主强调 */
--primary-hover: #4A54CF;    /* = brand-600 */
--primary-active: #3E48C2;   /* = brand-700 */
--primary-soft: rgba(91,102,219,.08);   /* 激活态底/柔和填充 */
--on-primary: #FFFFFF;       /* 主色上的文字 */
/* 暗色（提亮补偿明度，见 §7） */
--primary: #7C84EC;
--primary-hover: #8E95EF;
--primary-active: #6E78E6;
--primary-soft: rgba(124,132,236,.16);
```

> 说明：`--brand-500` 是品牌常量（浅暗同值）；`--primary` 是「可交互主强调」函数色，暗色下提亮以保证 AA 对比。组件一律引用 `--primary`，不要硬编码 `#5B66DB`。

### 2.2 中性色阶（Neutral）— 浅色（Apple 阶灰）

| Token | HEX | 用途 |
|-------|-----|------|
| `--bg` | `#F5F5F7` | 页面画布（Apple 标志性浅灰） |
| `--bg-elev` | `#FFFFFF` | 卡片 / 浮层 / 顶栏 |
| `--bg-hover` | `#ECECF0` | 悬停填充、进度轨道 |
| `--bg-subtle` | `#FAFAFC` | 内嵌区、代码块、骨架底、演示区底 |
| `--border` | `#E3E3E8` | 1px 细描边（默认） |
| `--border-strong` | `#C7C7CC` | 强调描边、分隔线、聚焦描边 |
| `--text-1` | `#1D1D1F` | 标题 / 正文主色（近黑） |
| `--text-2` | `#6E6E73` | 次级文字 / 元信息 |
| `--text-3` | `#86868B` | 占位符 / 三级提示（仅装饰性） |

### 2.3 语义色（Semantic）

> 均为「降饱和、Apple 调性」的系统色，避免刺眼。语义色同时驱动四态状态色（§2.5）。

**浅色**

| Token | HEX | Soft（底色） | 用途 |
|-------|-----|--------------|------|
| `--success` | `#2C9C62` | `--success-soft: #E1F5EA` | 通过 / 成功 |
| `--warning` | `#D98E1F` | `--warning-soft: #FBEEDB` | 风险 / 警告 |
| `--danger` | `#CC3B4E` | `--danger-soft: #FBE3E7` | 错误 / 拦截 |
| `--info` | `#1878B8` | `--info-soft: #E0EFFA` | 信息 / 提示 / 待验收 |

**暗色**（提亮补偿）

| Token | HEX | Soft |
|-------|-----|------|
| `--success` | `#31B572` | `--success-soft: #163A28` |
| `--warning` | `#F2A93B` | `--warning-soft: #3D2E12` |
| `--danger` | `#DE4B5E` | `--danger-soft: #3F1820` |
| `--info` | `#2E9BD6` | `--info-soft: #143545` |

### 2.4 聚焦环（Focus Ring）— 细环，非发光

```css
/* 浅色 */ --focus-ring: 0 0 0 3px rgba(91,102,219,.32);
/* 暗色 */ --focus-ring: 0 0 0 3px rgba(124,132,236,.42);
```

### 2.5 四态状态色板（✅🧪⚠️❌）— IA 核心语义

> 这是本系统区别于通用设计系统的关键：IA 用四态描述「功能真实度」，全站状态标识必须严格对应下表，**禁止错位**（尤其 🧪 不得呈现为 ✅）。

| 状态 | 含义 | 主色 | Soft 底 | 图标/符号 | 对应语义 |
|------|------|------|---------|-----------|----------|
| ✅ `verified` | 真实已验收 | `--success` `#2C9C62` | `--success-soft` | ✅ | success |
| 🧪 `wip` | 已接线 / 声明式待验收（**不得称已完成**） | `--info` `#1878B8` | `--info-soft` | 🧪 | info |
| ⚠️ `stub` | 前端假/缺，需接回真后端 | `--warning` `#D98E1F` | `--warning-soft` | ⚠️ | warning |
| ❌ `missing` | 前端缺失待建 | `--danger` `#CC3B4E` | `--danger-soft` | ❌ | danger |

```css
/* 状态色别名（自动随主题切换，推荐组件引用） */
--status-verified: var(--success);  --status-verified-soft: var(--success-soft);
--status-wip:      var(--info);     --status-wip-soft:      var(--info-soft);
--status-stub:     var(--warning);  --status-stub-soft:     var(--warning-soft);
--status-missing:  var(--danger);   --status-missing-soft:  var(--danger-soft);
```

### 2.6 「演示数据」标识色（见 §10 专章）

- 不占用状态色板，使用**中性虚线角标** + 微靛蓝点缀，确保与 ✅🧪⚠️❌ 永不混淆。
- 区域级用 `.demo-banner`（浅底 + 虚线边 + 文案「演示数据 · 仅用于原型评审，不进入生产」）。

---

## 三、排版（Typography）

### 3.1 字体栈

```css
--font-ui: 'Inter', system-ui, -apple-system, BlinkMacSystemFont,
           'PingFang SC', 'Microsoft YaHei', 'Segoe UI', Roboto, sans-serif;   /* 全部界面控件/列表/表单 */
--font-read: 'Georgia', 'Noto Serif SC', 'Songti SC', 'SimSun', serif;          /* 长文/书稿预览 */
--font-mono: 'SF Mono', ui-monospace, 'JetBans Mono', Menlo, Consolas, monospace; /* 数据/数字/代码 */
```

- 界面一律 `--font-ui`（Inter 优先，中文 PingFang SC / 微软雅黑兜底）。
- 长文 / 书稿预览用 `--font-read`（Georgia / Noto Serif SC），17–18px、行高 1.7、行宽 ≤ 68ch。
- 数字 / Token / 代码用 `--font-mono`。

### 3.2 字号阶梯（Apple 式层级 + 负字距）

| Level | Token | Size | Weight | Line-height | Letter-spacing | 用途 |
|-------|-------|------|--------|-------------|----------------|------|
| Display | `--fs-48` / `--text-4xl` | 48px | 700 | 1.08 | -0.025em | 落地页大标题 |
| Hero | `--fs-40` / `--text-3xl` | 40px | 700 | 1.10 | -0.020em | 区块主标题 |
| Title 1 | `--fs-32` / `--text-2xl` | 32px | 700 | 1.15 | -0.010em | 页面标题 |
| Title 2 | `--fs-28` / `--text-xl` | 28px | 600 | 1.20 | -0.010em | 区块标题 |
| Title 3 | `--fs-24` / `--text-lg` | 24px | 600 | 1.25 | -0.010em | 卡片标题 |
| Heading | `--fs-20` / `--text-md` | 20px | 600 | 1.30 | -0.010em | 小节标题 |
| Body-L | `--fs-17` / `--text-base` | 17px | 400 | 1.47 | -0.010em | 正文（Apple 默认） |
| Body | `--fs-16` / `--text-base` | 16px | 400 | 1.50 | -0.005em | 默认文本 |
| Subtext | `--fs-14` / `--text-sm` | 14px | 400 | 1.45 | 0 | 次要说明 / 表格单元 |
| Footnote | `--fs-13` | 13px | 400 | 1.40 | 0 | 脚注 / 元信息 |
| Micro | `--fs-12` / `--text-xs` | 12px | 500 | 1.33 | 0.010em | 徽标 / 标签（大写） |

- 同时提供 `--text-*` 别名（官方习惯）映射到上表，便于两套命名互用。
- 字重：`--fw-regular:400 / --fw-medium:500 / --fw-semibold:600 / --fw-bold:700`。
- 行高：`--lh-tight:1.1 / --lh-snug:1.25 / --lh-body:1.47 / --lh-relaxed:1.7`。
- 字距：`--ls-tight:-0.02em / --ls-snug:-0.01em / --ls-normal:0`。

---

## 四、间距 / 栅格 / 断点

### 4.1 间距刻度（4px 基准）

| Token | Value | 用途 |
|-------|-------|------|
| `--space-4` | 4px | 行内紧排 / icon 与文字间隙 |
| `--space-8` | 8px | 紧凑间距 |
| `--space-12` | 12px | 控件内距 |
| `--space-16` | 16px | 默认间距 |
| `--space-20` | 20px | 列表项间隙 |
| `--space-24` | 24px | 区块内距 / 卡片 pad |
| `--space-32` | 32px | 区块间距 |
| `--space-40` | 40px | 大区块 |
| `--space-48` | 48px | 大区块 / 面板内距 |
| `--space-64` | 64px | Hero / 页面级留白 |

### 4.2 容器与栅格

- 内容最大宽：`--container-sm:680px`（阅读行宽）· `--container-md:980px`（Apple 内容宽）· `--container-lg:1200px`（应用外壳）· `--container-xl:1280px`。
- 栅格：12 列，桌面槽宽 24px（`--space-24`），移动 16px；应用主体为「侧栏 + 流式内容」，非强制 12 列网格。
- 数据密集区（书库/扫榜/运行记录）可用紧凑列表，不强制栅格。

### 4.3 响应式断点

| 名称 | 宽度 | 行为 |
|------|------|------|
| Mobile | < 640px | 单列堆叠；顶栏 + 底部 Tab 栏；侧栏隐藏（汉堡）；字号整体降一档；触控目标 ≥ 44px |
| Tablet | 640–1024px | 侧栏折叠为 64px 图标轨；栅格 2 列；表单仍可用 |
| Desktop | > 1024px | 完整 240px 侧栏 + 内容；栅格 3–4 列；容器 ≤ 1200px |
| Wide | > 1280px | 容器封顶 1200，两侧留白增大 |

- 断点变量：`--bp-sm:640px · --bp-md:768px · --bp-lg:1024px · --bp-xl:1280px`。
- 移动端：卡片满宽、表单纵向、表格转卡片列表（见 §6.8）。

---

## 五、圆角 / 描边 / Elevation

### 5.1 圆角刻度（Apple 克制）

```css
--radius-sm: 8px;   /* 标签/小控件/芯片 */
--radius-md: 12px;  /* 按钮/输入/卡片 */
--radius-lg: 16px;  /* 浮层/大卡片 */
--radius-xl: 20px;  /* 大弹窗/面板 */
--radius-full: 9999px; /* 头像/胶囊/主 CTA */
```

### 5.2 描边（1px hairline）

- 默认 `1px solid var(--border)`；强调/聚焦用 `var(--border-strong)`。
- 暗色下靠细描边 + 背景明度差表达层级（阴影在纯黑上几乎不可见）。

### 5.3 阴影（仅 1–3 档极淡值，杜绝发光）

| Level | Token | 值（浅） | 值（暗） | 用途 |
|-------|-------|----------|----------|------|
| Flat | （默认） | none + 1px 细描边 | none + 1px 细描边 | 卡片/分区 |
| Raised | `--shadow-sm` | `0 1px 3px rgba(0,0,0,.06)` | `0 1px 3px rgba(0,0,0,.4)` | 卡片/下拉 |
| Floating | `--shadow-md` | `0 4px 16px rgba(0,0,0,.08)` | `0 4px 16px rgba(0,0,0,.5)` | 浮层/抽屉 |
| Overlay | `--shadow-lg` | `0 12px 32px rgba(0,0,0,.12)` | `0 12px 32px rgba(0,0,0,.55)` | 命令面板/大弹窗 |

> 严禁任何 `box-shadow` 外发光 / 霓虹辉光。状态点、进度条、徽标一律无发光。

### 5.4 Z-index

```css
--z-base:0; --z-dropdown:100; --z-sticky:200; --z-modal:300; --z-toast:400;
```

### 5.5 动效（克制，默认 ≤200ms）

```css
--dur-fast: 120ms;  /* hover/微交互 */
--dur-base: 180ms;  /* 展开/收起/浮条 */
--dur-slow: 260ms;  /* 弹窗/面板入场 */
--ease-standard: cubic-bezier(0.2, 0, 0, 1);
```

---

## 六、组件规范（覆盖 IA 全部界面元素）

> 命名约定：沿用 Phase 1 原型既有类名（`.btn` `.card` `.nav-item` `.sidebar` `.topbar` `.ai-panel` `.chat` `.cmdk` `.tabbar` `.badge` `.table` `.dialog` `.drawer` `.toast` `.input` `.select` `.switch` `.tag` `.progress` `.skeleton` `.empty` `.page-header` `.stat-card` `.row-menu` `.stepper` `.segmented` `.pager` `.ctx-chip` `.ai-floating-bar`），Phase 3 直接复用、零迁移成本。
> 每条给出：**类名 + Token 引用 + 结构 + 状态**。所有视觉属性必须用 `var(--token)`，禁止硬编码。

### 6.1 基础控件

#### Button（按钮）
- 类名：`.btn` + `.btn--primary | .btn--secondary | .btn--ghost | .btn--danger` + `.btn--sm | .btn--md | .btn--lg`。
- 主色 = `var(--primary)`；次级 = 透明底 + `var(--text-1)` + `1px solid var(--border-strong)`；ghost = 透明 + `var(--primary)` + hover `var(--primary-soft)`；danger = `var(--danger)` 底 + 白字。
- 圆角：主 CTA 用 `var(--radius-full)`（胶囊，Apple 标志）；次级/ghost 用 `var(--radius-md)`。
- 尺寸：S 高 32 / 14px / pad 0 14；M 高 40 / 16px / pad 0 20；L 高 48 / 17px / pad 0 28。
- 状态：default / hover（`var(--primary-hover)`）/ active（`var(--primary-active)`）/ disabled（降透明度 + 禁指针）/ loading（左侧 spinner + 禁用，spinner 用 `var(--primary)` 描边）。
- 聚焦：`box-shadow: var(--focus-ring)`（细环，非发光）。

#### Input / Select / Textarea（输入/选区）
- 类名：`.input` / `.select` / `.textarea`，状态 `.input--error` / `.input--success`。
- 高 40(M)；`bg:var(--bg-elev)`；`border:1px solid var(--border)`；`radius:var(--radius-md)`；`pad:0 14`；`font:16/400`；`color:var(--text-1)`；placeholder `var(--text-3)`。
- 聚焦：`border-color:var(--primary)` + `box-shadow:var(--focus-ring)`（仅细环）。
- error：`border-color:var(--danger)`；success：`border-color:var(--success)`。
- 敏感字段（API Key / 平台凭据）：输入类型 `password` 或掩码，提交仅走 Header/加密，**不回显明文**（遵循 Fernet 规范）。

#### Switch（开关）
- 类名：`.switch`（原生 checkbox 视觉封装），`data-state="checked|unchecked"`。
- 开 = `var(--primary)` 底 + 白点；关 = `var(--bg-hover)` 底 + `var(--text-3)` 点；过渡 `var(--dur-fast)`。

#### Checkbox（复选）
- 类名：`.checkbox`，`data-state="checked|unchecked"`；选中 = `var(--primary)` 底 + ✓。

#### Slider（滑块）
- 类名：`.slider`；轨道 `var(--bg-hover)`；填充 `var(--primary)`；无发光。

#### Tag（标签）
- 类名：`.tag`；胶囊：`font:12/500`；`border:1px solid var(--border)`；`color:var(--text-2)`；透明底。选中态：`bg:var(--primary-soft)` + `color:var(--primary)` + `border-color:var(--primary)`。

#### Avatar（头像）
- 类名：`.avatar`；`radius:var(--radius-full)`；`bg:var(--brand-100)`；`color:var(--brand-700)`；尺寸 24/32/40。

#### Tooltip（提示）
- 类名：`.tooltip`；延迟 `var(--dur-base)` 出现；`bg:var(--text-1)`；`color:var(--bg-elev)`；`radius:var(--radius-sm)`；`font:12/500`。

### 6.2 状态与标识（关键）

#### Badge & 四态状态（徽标 / 状态）
- 类名：`.badge` + `.badge--verified | .badge--wip | .badge--stub | .badge--missing`。
- 胶囊：`font:12/600`；`pad:2px 8px`；`radius:var(--radius-full)`；`bg:var(--status-X-soft)`；`color:var(--status-X)`。
- 推荐组合「色点 + 文案」：`<span class="badge badge--wip"><i class="dot"></i>待验收</span>`，dot 直径 6px `bg:var(--status-X)`。
- **四态映射严格按 §2.5**：✅→verified(green) ｜ 🧪→wip(blue) ｜ ⚠️→stub(amber) ｜ ❌→missing(red)。🧪 文案必须含「待验收/声明式」，不得写「已就绪」。

#### Dot（状态点 · 去发光）
- 直径 8px 实心圆，`bg:var(--status-X)`。**严禁 box-shadow 辉光**；如「活动」用 opacity 呼吸动画。

#### 演示数据角标 / 区域条（见 §10）
- 内联：`.badge.badge--demo` —— 虚线 `1px dashed var(--border-strong)`；`bg:var(--bg-subtle)`；`color:var(--text-2)`；前缀微靛蓝点 `var(--brand-400)`；文案「演示数据」。
- 区域：`.demo-banner` —— 全宽条，`bg:var(--bg-subtle)`，`border:1px dashed var(--border-strong)`，`radius:var(--radius-md)`，`font:13/500`，文案「演示数据 · 仅用于原型评审，不进入生产」。

### 6.3 布局 / 导航

#### App Shell（应用外壳）
- 类名：`.app-shell`（CSS Grid：侧栏 + 顶栏 + 内容 + 可选 AI 面板）。
- 桌面：`grid-template-columns: 240px 1fr;`（含 AI 面板时 `240px 1fr 320px`）。
- 顶栏 sticky 高 56px；内容区 `bg:var(--bg)`，内距 `--space-24`，最大宽 `--container-lg`。
- 三栏工作台（编辑器/控制台）：左 240 导航 + 中内容自适应 + 右 320 AI 面板（可折叠）。

#### Sidebar Nav（侧栏导航 · 10 项 + 二级展开）
- 类名：`.sidebar` + `.nav` + `.nav-group` + `.nav-item` + `.nav-subitem`。
- 侧栏宽 240px（桌面）；项 `radius:var(--radius-md)`；激活项 `bg:var(--primary-soft)` + `color:var(--primary)` + 左侧 2px `var(--primary)` 指示条；hover `bg:var(--bg-hover)`。
- 二级展开：`<button class="nav-item" aria-expanded="true|false">` 控制 `.nav-subitem` 显隐；子项缩进 `--space-24`，激活态同主色。
- 10 项一级（来自 IA）：控制台 / AI 助手 / App Center / 小说创作 / 热点中心 / Agent 中心 / Skill 中心 / Plugin 中心 / 系统设置 /（移动端另见底部 Tab）。每项可挂二级（如「小说创作 → 扫榜中心 / 书库 / 编辑器 / 进度 / 审核 / 版本树 / 伏笔」）。

#### Top Bar（顶栏）
- 类名：`.topbar` + `.topbar-breadcrumb` + `.topbar-actions` + `.cmd-trigger`。
- 高 56px；`bg:var(--bg-elev)`；`border-bottom:1px solid var(--border)`；sticky；**不使用 backdrop-filter**。
- 含：面包屑（当前位置）、⌘K 触发（`[⌘K]` 视觉 + `data-cmd`）、主题切换（`.switch` 或图标按钮）、头像（`.avatar`）。

#### Tabs（标签页）
- 类名：`.tabs` + `.tab`（`[aria-selected]` / `data-state="active"`）。
- 下划线式：active 底部 2px `var(--primary)` + `color:var(--primary)`；其余 `var(--text-2)`，hover `var(--text-1)`。

#### Command Palette ⌘K（命令面板）
- 类名：`.cmdk` + `.cmdk__input` + `.cmdk__list` + `.cmdk__item`（`data-selected="true"`）。
- 居中浮层，`bg:var(--bg-elev)`，`radius:var(--radius-xl)`，`shadow:var(--shadow-lg)`，`border:1px solid var(--border)`；遮罩 `rgba(0,0,0,.25)`（亮）/`.5`（暗），**无模糊**。
- 输入区顶部，列表模糊搜索；条目 hover/选中 `bg:var(--primary-soft)`；分组标题 `var(--text-3)` 大写小字。
- 命令示例：「AI：续写本章」「AI：分析市场」「跳转：书库」「主题：切换暗色」。

#### Mobile Tab Bar（移动端底部 Tab · 5 Tab）
- 类名：`.tabbar` + `.tabbar__item`（`[aria-current="page"]`）。
- 固定底部，`bg:var(--bg-elev)`，`border-top:1px solid var(--border)`；5 项：首页 / AI助手 / 项目 / 任务 / 我的（对应 IA 第四节）。
- 每项图标 + 12px 标签；激活 `color:var(--primary)`；触控目标 ≥ 44px。

#### Page Header（页面标题区）
- 类名：`.page-header`；含标题（`--fs-28`/`--fw-semibold`）+ 副标题（`--text-2`）+ 右侧操作区（按钮/⌘K）。底部 `border-bottom:1px solid var(--border)` 或留白分隔。

### 6.4 容器 / 反馈

#### Card（卡片）
- 类名：`.card` + `.card__header` / `.card__body` / `.card__footer`。
- `bg:var(--bg-elev)`；`border:1px solid var(--border)`；`radius:var(--radius-lg)`；`pad:var(--space-24)`；`shadow:var(--shadow-sm)`。
- 暗色靠 `--bg-elev` 与 `--bg` 明度差 + 细描边建立层级。
- 变体：`.card--flush`（无 pad，用于内嵌列表）、`.card--demo`（演示区，挂 `.demo-banner`）。

#### Dialog / Drawer（对话框 / 抽屉）
- 类名：`.dialog`（`data-state="open|closed"`）／ `.drawer`（`data-state`）。
- Dialog：`bg:var(--bg-elev)`，`radius:var(--radius-xl)`，`border:1px solid var(--border)`，`shadow:var(--shadow-lg)`，居中；遮罩 `rgba(0,0,0,.25/.5)`，**无模糊**。
- Drawer：面板 `bg:var(--bg-elev)`，`border-left:1px solid var(--border)`，`shadow:var(--shadow-md)`，宽 360–420px，右滑入；左滑入变体用于筛选。
- 均含 `role="dialog"` + `aria-modal` + 焦点陷阱 + Esc 关闭。

#### Toast（轻提示）
- 类名：`.toast` + `.toast--success | --warning | --danger | --info`（`data-state="open|closed"`）。
- 右下角堆叠，`z:var(--z-toast)`；左侧 3px 语义色条（`var(--X)`）+ `bg:var(--bg-elev)` + `border` + `shadow-md`。
- 非阻塞；自动消失（success/info 4s，warning/danger 6s）；可手动关闭。错误优先用 Toast（见 UI_UX_GUIDE 错误态）。

#### Table / DataTable（表格 · 桌面高密度 → 移动卡片列表）
- 类名：`.table` + `.table__head` / `.table__row` / `.table__cell`；移动 `.card-list` + `.card-list__item`。
- 行高 44px（默认，`--space-44` 预留）｜ 紧凑档 40px（`--table-compact`）；行间 `border-bottom:1px solid var(--border)`。
- 表头：`color:var(--text-2)`，`font:13/600`，大写 + `ls:.04em`；行 hover `bg:var(--bg-hover)`。
- 书库（6 列：书名/类型/状态/字数/章节/更新时间）+ 行末 7 项菜单（见 RowActionMenu）。
- 移动端：表格转 `.card-list`，每行为一张 `.card`，字段竖向排列，主操作前置。

#### Progress（进度 · 线性 / 环形）
- 类名：`.progress` + `.progress--linear | --radial`。
- 线性：轨道 `var(--bg-hover)` 高 6px `radius:full`；填充 `var(--primary)`；无发光。品牌进度可用 `var(--brand-400)`。
- 环形：`conic-gradient(var(--primary) X%, var(--bg-hover) 0)` 或 SVG stroke；中心显示百分比（`--fs-13`）。
- 创作进度阶段用 Stepper（§6.6）。

#### Skeleton / Empty / Error（三态）
- Skeleton `.skeleton`：纯色交替 `var(--bg-hover)`→`var(--bg-subtle)`（**无霓虹**）；或 spinner（`border:2px solid var(--border-strong)` + `border-top-color:var(--primary)`）。
- Empty `.empty`：居中 + 线性图标（`color:var(--text-3)`）+ 标题 `17/600 text-1` + 描述 `14 text-2` + 可选 ghost 按钮。
- Error `.error`：内联条 `bg:var(--danger-soft)` + `color:var(--danger)` + `border:1px solid var(--danger-soft)`；整页错误用 48px 危险色 soft 图标 + 文案。

### 6.5 AI 专用组件

#### AI Panel（AI 侧面板）
- 类名：`.ai-panel`（右栏 320px，可折叠）；含面板头（标题 + 折叠按钮）+ `.chat` + 上下文区（`.ctx-chip` 列表）。

#### Chat Bubble（聊天气泡）
- 类名：`.chat` + `.chat__bubble` + `.chat__bubble--user | --assistant`。
- user：右对齐，`bg:var(--primary)`，`color:var(--on-primary)`，`radius:var(--radius-lg)`（右下小角）。
- assistant：左对齐，`bg:var(--bg-elev)`，`border:1px solid var(--border)`，`color:var(--text-1)`，`radius:var(--radius-lg)`（左下小角）。
- 流式输出（SSE）用 `.chat__streaming` 光标；AI 操作显示预估 Token（`.chat__cost`，`--text-3` 小字）。

#### Chat Input（对话输入区）
- 类名：`.chat__input`（类 `.input` 扩展）；含：文本框 + 附件按钮（文件/图片）+ 发送按钮（`.btn--primary`）+ 上下文挂载入口。
- 不阻断编辑：AI 操作不弹模态、不覆盖正在编辑内容（见 UI_UX_GUIDE §4.2）。

#### Context Chip（项目上下文挂载 chip）
- 类名：`.ctx-chip`；胶囊：`bg:var(--brand-100)`，`color:var(--brand-700)`，`border:1px solid var(--brand-200)`，`radius:full`，含 ✕ 移除；hover `bg:var(--brand-200)`。
- 用于把「当前 project / 文件 / 章节」挂载到 Copilot 上下文。

#### AI Floating Bar（编辑器选中浮条）
- 类名：`.ai-floating-bar`；选中文本后浮现于选区上方：`[续写][改写][润色][扩写][去AI味]`；`bg:var(--bg-elev)`，`shadow:var(--shadow-md)`，`radius:var(--radius-md)`，`border:1px solid var(--border)`；每项 hover `bg:var(--bg-hover)`。

### 6.6 领域/业务组件（Phase 3 用基础组件组合）

以下为 IA 高频界面元素，Phase 3 用上述基础组件拼装，给出构建块：

| 组件 | 类名 | 构建块 | 说明 |
|------|------|--------|------|
| StatCard（数据概览卡） | `.stat-card` | `.card` + 大数字(`--fs-28`) + 标签(`--text-2`) + 趋势(`--success/--danger`) | 控制台「进行中/已完成/本月 token」 |
| RowActionMenu（行末菜单） | `.row-menu` | `.btn--ghost` + Popover + 7 项（打开/编辑/扫榜/版本/审核/导出/删除） | 书库 7 项行菜单 |
| Stepper（创作阶段） | `.stepper` | 节点圆(`--status-*`) + 连接线(`--bg-hover`) + 标签 | 进度中心「规划✓/蓝图⏳/写作/终审」 |
| Segmented（分段控制） | `.segmented` | 胶囊容器 + `.segmented__item[aria-pressed]` | 编辑器/视图切换 |
| Pager（分页） | `.pager` | 上/下页 `.btn--ghost` + 页码 | 书库/列表分页 |
| VersionTree（版本树） | `.version-tree` | 自定义 SVG/嵌套列表 + 节点状态色 | 版本树（真实 project_id） |
| ReviewRadar（7 维审核雷达） | `.review-radar` | SVG 雷达 + 7 轴 + `.badge--status-*` | 审核中心 7 维评分 |
| CostChart（成本曲线） | `.cost-chart` | SVG/柱状 + 坐标轴(`--text-3`) + 阈值线(`--warning`) | 成本追踪（`/admin/budgets`） |
| PublishRecords（发布记录） | `.publish-records` | `.table` + 状态徽标 | 发布状态机 |
| DAG Editor（编排画布） | `.dag-editor` | SVG 节点 + 连线 + 显式 501 提示 | 自定义 DAG 未接执行器，须如实提示「待验收」 |
| ForeshadowingBoard（伏笔看板） | `.foreshadowing-board` | 卡片网格 + 关联线 | 伏笔追踪 |
| PlatformConnection（平台连接） | `.platform-conn` | `.input[type=password]` + 加密提交 + 不回显 | 平台凭据（Fernet） |

---

## 七、暗色主题变量对照表

> 浅色优先为默认；暗色 = 可选 `data-theme="dark"` 开关（`<html data-theme="dark">`），localStorage 持久化（键建议 `starlume-theme`）。**不闪白**：`index.html` 内联脚本在渲染前预判主题。

| Token | 浅色（Light） | 暗色（Dark） | 说明 |
|-------|---------------|--------------|------|
| `--bg` | `#F5F5F7` | `#000000` | 画布（Apple 纯黑） |
| `--bg-elev` | `#FFFFFF` | `#1C1C1E` | 卡片/浮层 |
| `--bg-hover` | `#ECECF0` | `#2C2C2E` | 悬停填充 |
| `--bg-subtle` | `#FAFAFC` | `#161618` | 内嵌区/演示底 |
| `--text-1` | `#1D1D1F` | `#F5F5F7` | 主文字 |
| `--text-2` | `#6E6E73` | `#AEAEB2` | 次级文字 |
| `--text-3` | `#86868B` | `#8E8E93` | 三级提示 |
| `--border` | `#E3E3E8` | `#38383A` | 细描边 |
| `--border-strong` | `#C7C7CC` | `#48484A` | 强调描边 |
| `--primary` | `#5B66DB` | `#7C84EC` | **主色：暗色提亮补偿明度** |
| `--primary-hover` | `#4A54CF` | `#8E95EF` | |
| `--primary-active` | `#3E48C2` | `#6E78E6` | |
| `--primary-soft` | `rgba(91,102,219,.08)` | `rgba(124,132,236,.16)` | |
| `--on-primary` | `#FFFFFF` | `#FFFFFF` | |
| `--success` | `#2C9C62` | `#31B572` | |
| `--warning` | `#D98E1F` | `#F2A93B` | |
| `--danger` | `#CC3B4E` | `#DE4B5E` | |
| `--info` | `#1878B8` | `#2E9BD6` | |
| `--focus-ring` | `0 0 0 3px rgba(91,102,219,.32)` | `0 0 0 3px rgba(124,132,236,.42)` | |
| `--shadow-sm/md/lg` | 见 §5.3 浅值 | 见 §5.3 暗值 | 暗色靠描边，阴影极弱 |

**暗色处理关键决策**：
- 保留 Apple 暗色方法论（纯黑画布 + UIKit 阶灰 + 零发光），仅把主色替换为提亮靛蓝 `#7C84EC`（品牌 `#5B66DB` 在纯黑上对比不足，提亮后保证 AA）。
- 层级靠 1px 细描边 + 背景明度差 + 极弱阴影，不用辉光。
- 不回归旧霓虹 `#0B0F19` + `#22D3EE`。
- **备选**：若团队更偏好「靛蓝和谐」的近黑（官方 `DESIGN_SYSTEM.md` 用 `--bg-base:#14161C`），可作为主题变体，但本规范默认 Apple 纯黑 `#000`。

---

## 八、与 shadcn / Radix 原语对应

> 原则（官方 COMPONENT_SPEC）：优先成熟组件库 Radix/shadcn，禁止重复造轮子；页面只组合、不写业务逻辑；Token 驱动。

| 我们的类 | Radix 原语 | 关键 `data-*` / 属性 |
|----------|------------|----------------------|
| `.btn` | `@radix-ui/react-slot` 封装 `<Button>` | `disabled`、`data-loading` |
| `.dialog` | `@radix-ui/react-dialog` | `data-state="open\|closed"` |
| `.drawer` | Dialog + 方向变体 | `data-state` |
| `.tabs` / `.tab` | `@radix-ui/react-tabs` | `data-state="active\|inactive"`、`aria-selected` |
| `.switch` | `@radix-ui/react-switch` | `data-state="checked\|unchecked"` |
| `.checkbox` | `@radix-ui/react-checkbox` | `data-state="checked\|unchecked"` |
| `.select` | `@radix-ui/react-select` | `data-state`、`data-placeholder` |
| `.toast` | `@radix-ui/react-toast` | `data-state="open\|closed"`、`type` |
| `.tooltip` | `@radix-ui/react-tooltip` | `data-state` |
| `.cmdk` | `cmdk` 库 | `data-selected="true"`、`aria-selected` |
| `.row-menu` | `@radix-ui/react-dropdown-menu` | `data-state` |
| `.avatar` | `@radix-ui/react-avatar` | — |
| `.progress--radial` | `@radix-ui/react-progress` | `data-state`、`value` |
| `.slider` | `@radix-ui/react-slider` | `data-state` |

**可访问性（A11y）要点**：
- 所有交互元素 `focus-visible` 显示 `--focus-ring` 细环（`:focus-visible { outline:none; box-shadow:var(--focus-ring); }`）。
- 对话框/抽屉：`role="dialog"` + `aria-modal="true"` + 焦点陷阱 + Esc 关闭 + 背景滚动锁定。
- 导航/标签页：`aria-current` / `aria-selected`；侧栏二级用 `aria-expanded`。
- 状态色不止靠颜色：四态徽标必须同时带符号（✅🧪⚠️❌）或文字，满足非色彩依赖（WCAG 1.4.1）。
- 触控目标 ≥ 44px（移动端）。
- 对比度：所有文本/图标满足 WCAG AA（正文 4.5:1，大字 3:1）；主色 `#5B66DB` 在白底对比 ≈ 5.0:1（AA 通过），暗色提亮 `#7C84EC` 在纯黑对比充足。

---

## 九、反模式清单（禁止事项）

### Never Do（禁止）
- ❌ 任何 `box-shadow` 外发光 / 霓虹辉光（删除 `--cyan:#22D3EE` 思路）。
- ❌ `backdrop-filter: blur()` 毛玻璃——顶栏、弹层、命令面板一律用实色 + 细描边。
- ❌ 大面积渐变背景或发光渐变星徽。
- ❌ 装饰性重投影（>3 档、>0.12 不透明度）。
- ❌ 多强调色混用——主强调只有 `#5B66DB`（品牌靛蓝），无第二蓝。
- ❌ 传统后台管理 / ERP 风（密集表格堆砌、多级树状菜单、纯功能堆叠无留白）。
- ❌ 回归纯暗色霓虹（`#0B0F19` + `#22D3EE`）。
- ❌ **把 🧪 待验收 / ⚠️ 需接回 / ❌ 缺失 伪装成 ✅ 已完成**（IA 红线）。
- ❌ 演示数据进入生产、或不加「演示数据」标注冒充真实（§10）。
- ❌ 硬编码颜色/字号/间距——一律 `var(--token)`。
- ❌ 敏感字段（API Key / 平台凭据）明文回显。

### Prefer（推荐）
- ✅ 用 1px 细描边 + 极淡投影建立层级。
- ✅ 用留白与字号层级组织信息，而非分割线堆砌。
- ✅ 暗色靠明度差 + 细描边表达层级。
- ✅ 长文用 `--font-read`，界面用 `--font-ui`，数据用 `--font-mono`。
- ✅ 数据密集区用紧凑表格（行高 44/40px），全局保持 Apple 留白。
- ✅ 每个列表/区域设计空状态（`.empty`）。
- ✅ 状态四态 + 演示数据角标，全程显式。

---

## 十、演示数据标注规范（Phase 3 强制）

> 决策：原型评审阶段允许使用清晰标注「演示数据」的占位内容（仅演示、不进生产）。但必须**显式、可识别、不可与真实状态混淆**。

### 10.1 两条规则
1. **任何 MOCK / 占位内容**，要么挂内联 `.badge.badge--demo`（小区域/单卡片），要么被 `.demo-banner` 包裹（整块区域）。二选一，不得遗漏。
2. **生产构建必须不渲染** `.badge--demo` / `.demo-banner`（通过环境变量/构建开关剔除），确保演示标识不进生产。

### 10.2 组件（见 §6.2 / §6.3）
- 内联角标：`<span class="badge badge--demo">演示数据</span>`（虚线边 + 中性 + 微靛蓝点）。
- 区域条：`<div class="demo-banner">演示数据 · 仅用于原型评审，不进入生产</div>`。

### 10.3 必须加「演示数据」标注的 IA 区块（Phase 3 重点）
> 以下区块在原型评审期使用占位数据，必须带标注；生产期接真实后端后移除标注。

| IA 区块 | 占位原因 | 标注方式 |
|---------|----------|----------|
| 控制台 · 数据概览（AI 调用/内容数/成本） | 原型期可能无真实统计 | 整块 `.demo-banner` |
| 控制台 · 最近项目 / 进行中任务 | 占位样本 | 卡片 `.badge--demo` |
| AI 助手 · 对话示例 / 上下文样例 | 演示对话 | 气泡区 `.demo-banner` |
| 扫榜中心 · 十层分析示例 | 🧪 待真实 Provider | 分析卡 `.badge--demo` + 状态 🧪 |
| 书库 · 示例书籍 | 占位书条目 | 行 `.badge--demo` |
| 热点中心 · 内容生成样例 | 🧪 待 Provider | 生成卡 `.badge--demo` |
| Agent/Skill 中心 · 运行样例 | 🧪 声明式待验收 | 列表 `.badge--demo` + 状态 🧪 |
| 成本曲线 / 发布记录样例 | 占位 | 图表 `.badge--demo` |

> 状态四态（✅🧪⚠️❌）与「演示数据」角标**可叠加**：例如「扫榜十层分析」同时标 🧪（真实度）+ 演示数据（占位）。两者语义不同，不冲突。

---

## 十一、品牌星徽处理（Starlume Mark）

- 星徽用**单色 SVG**，`fill: currentColor`，默认 `color: var(--primary)`（品牌靛蓝，因主色已是靛蓝）。中性语境（顶栏单色标）可用 `color: var(--text-1)`。
- **禁止径向渐变辉光**；如需层次，最多一档扁平双色 `linear-gradient(var(--brand-500), var(--brand-400))`，默认纯色。
- 字标 `Starlume AI`：`--font-ui` 600，`color: var(--text-1)`，`letter-spacing:-0.01em`；其中 `AI` 用 `var(--primary)` 点缀。

```css
.starlume-mark { width: 28px; height: 28px; color: var(--primary); }
.starlume-mark svg { fill: currentColor; display: block; }
.starlume-wordmark { font-family: var(--font-ui); font-weight: 600; color: var(--text-1); letter-spacing: -0.01em; }
.starlume-wordmark .ai { color: var(--primary); }
```

暗色下星徽无需改结构——`--primary` 自动切换为提亮靛蓝 `#7C84EC`，保持扁平、无发光。

---

## 十二、给 Phase 3 原型构建师的消费指南（速查）

1. **唯一源**：`starlume-tokens.css`（本目录）+ 本文件。直接内联 tokens.css，组件用本文类名。
2. **主色**：所有强调用 `var(--primary)`（= `#5B66DB` 浅 / `#7C84EC` 暗），**不要**写 `#0071E3`、`#22D3EE`、`#6366F1`。
3. **四态状态**：用 `.badge--verified/wip/stub/missing`，严格对应 ✅🧪⚠️❌（§2.5）。
4. **演示数据**：占位区必挂 `.badge--demo` 或 `.demo-banner`（§10）。
5. **暗色**：`<html data-theme="dark">` 切换；组件不写主题分支，靠变量自动适配。
6. **留白/零发光**：卡片用 `border + shadow-sm`，浮层用 `shadow-md/lg`，无 blur、无 glow。
7. **移动端**：`<640` 单列 + 底部 5 Tab；表格转 `.card-list`；触控 ≥44px。
8. **A11y**：`focus-visible` 细环、对话框焦点陷阱、状态色配符号。
9. **覆盖 IA**：组件库须覆盖 10 项一级导航 + 31 项功能入口 + 移动 5 Tab + 配置可视化清单（§6 已列全）。
10. **最难实现区块**（详见回传主理人说明）：DAG 编辑器、版本树、7 维审核雷达、成本曲线、三栏编辑器 + AI 面板联动、⌘K 命令面板。

---

> **一句话总结**：颜色是星禾的靛蓝 `#5B66DB`，气质是 Apple 的克制留白；四态状态（✅🧪⚠️❌）与演示数据角标贯穿全站，浅色优先、暗色可选，零发光、零霓虹、零 ERP 风。
