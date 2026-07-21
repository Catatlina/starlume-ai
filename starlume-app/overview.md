# StarLume AI · 生产级全栈交付

## 架构

```
┌──────────────────────────────────────────┐
│  前端 React SPA  (Vite · :5173)          │
│  ├─ AuthContext (JWT token 管理)          │
│  ├─ 17 页面 (6 个页面文件)               │
│  ├─ API 客户端 (自动带 Authorization)     │
│  └─ 降级策略 (API 不可用 → 演示数据)      │
├──────────────────────────────────────────┤
│  后端 Express API  (Node · :3001)         │
│  ├─ SQLite 持久化 (mock/starlume.db)      │
│  ├─ JWT 认证 (login/register/me)         │
│  ├─ authMiddleware (开发可选/生产必选)     │
│  └─ 20 个端点 (CRUD + toggle + import)   │
├──────────────────────────────────────────┤
│  数据库 SQLite                             │
│  ├─ 9 张表 (users/agents/skills/…)        │
│  ├─ 种子数据 (2 用户 + 完整演示数据)       │
│  └─ WAL 模式 (高并发读写)                  │
└──────────────────────────────────────────┘
```

## 启动

```bash
cd starlume-app
npm install        # 所有依赖已装
npm run api        # 后端 → :3001 (SQLite + JWT)
npm run dev        # 前端 → :5173 (Vite proxy → :3001)
```

## 测试账号

| 用户名 | 密码 | 角色 |
|--------|------|------|
| admin | admin123 | 徐湘阳 (管理员) |
| wuyu | wuyu123 | 舞雩 (协作成员) |

## 认证流程

1. 首次访问 → 登录页 (`/login`)
2. 调用 `POST /api/v1/auth/login` → 获得 JWT token
3. Token 存入 localStorage → 所有 API 请求自动带 `Authorization: Bearer <token>`
4. 刷新页面 → `GET /api/v1/auth/me` 恢复会话
5. 登出 → 清除 token → 回到登录页

## 数据持久化

- 所有数据存储在 `mock/starlume.db` (SQLite)
- 创建/修改的项目/任务重启后保留
- 导入的 Agent/Skill/Plugin 持久化
- 删除 `mock/starlume.db` 后重启自动重建 + 种子数据

## 构建

```
54 modules · TS 零错误
dist/index.html → 0.68 KB
dist/assets/index.css → 14.65 KB (gzip 3.68 KB)
dist/assets/index.js → 296.52 KB (gzip 89.61 KB)
```
