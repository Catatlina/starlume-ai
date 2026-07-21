# StarLume App · 生产前端

从设计原型 `starlume-platform-prototype.final.html` 拆出的生产级 React 项目。

## 启动

```bash
# 1. 依赖安装
npm install

# 2. 启动 Mock API 后端（开发用，3001 端口）
npm run api

# 3. 启动前端（5173 端口，自动代理 /api → 3001）
npm run dev

# 4. 生产构建
npm run build
```

## 项目结构

```
starlume-app/
├── mock/server.ts           # Mock API 服务器（Express，3001 端口）
├── src/
│   ├── main.tsx             # 入口
│   ├── App.tsx              # 路由配置
│   ├── index.css            # 全局样式 + 组件类
│   ├── tokens.css           # 49 个 CSS 设计令牌（继承自原型）
│   ├── components/
│   │   ├── AppShell.tsx     # 全局布局（侧栏 + 顶栏 + 内容）
│   │   └── ui/
│   │       ├── Icon.tsx     # 22 个 SVG 图标（与原型一致）
│   │       ├── Badge.tsx    # 四态徽标 + 演示数据标注
│   │       └── Toast.tsx    # Toast 通知系统
│   ├── pages/
│   │   ├── Console.tsx      # 控制台（已接入 API + 降级策略）
│   │   └── Placeholder.tsx  # 占位页面（逐步迁移中）
│   ├── lib/
│   │   ├── api.ts           # API 客户端（15 个端点）
│   │   └── tokens.ts        # 设计令牌类型化访问
│   ├── hooks/
│   │   └── useApi.ts        # API 数据获取 Hook
│   └── types/
│       └── index.ts         # TypeScript 类型定义
└── dist/                    # 生产构建输出
```

## API 端点

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/v1/stats/overview` | GET | 控制台统计 |
| `/api/v1/modules/health` | GET | 模块健康度 |
| `/api/v1/projects` | GET | 项目列表 |
| `/api/v1/tasks` | GET | 任务列表 |
| `/api/v1/hotspots` | GET | 热点列表 |
| `/api/v1/agents` | GET | Agent 列表 |
| `/api/v1/skills` | GET | Skill 列表 |
| `/api/v1/plugins` | GET | Plugin 列表 |
| `/api/v1/modules` | GET | App Center 模块 |
| `/:type/:id/toggle` | POST | 安装/卸载切换 |
| `/:type/import` | POST | 导入（Agent/Skill/Plugin/Module） |

## API 降级策略

所有页面在 API 不可用时自动使用内置演示数据，并标注 `.demo-banner` 提示。当 API 连接正常时显示实时数据 + 绿色连接指示。

## 设计令牌

`src/tokens.css` 包含 49 个 CSS 变量（从 `starlume-platform-prototype.final.html` 提取），覆盖：
- 品牌色（#5B66DB 靛蓝 50-900 阶）
- Apple 阶灰背景 + 三级文字
- 四态语义色（✅🧪⚠️❌）
- 字体/字号/字距/行高
- 间距刻度（4px 基准）
- 圆角/阴影/Z-index
- 响应式断点 + 动效

暗色主题通过 `[data-theme="dark"]` 切换。
