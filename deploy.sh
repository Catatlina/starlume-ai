#!/bin/bash
# StarLume AI · 服务器一键部署脚本
# 使用: chmod +x deploy.sh && ./deploy.sh

set -e

APP_DIR="/opt/starlume"
REPO="git@github.com:Catatlina/starlume-ai.git"

echo "🚀 StarLume AI · 开始部署"

# 1. 克隆/更新代码
if [ -d "$APP_DIR" ]; then
  echo "📦 更新代码…"
  cd "$APP_DIR"
  git pull origin main
else
  echo "📦 克隆仓库…"
  git clone "$REPO" "$APP_DIR"
  cd "$APP_DIR"
fi

# 2. 安装依赖
echo "📦 安装依赖…"
cd "$APP_DIR/starlume-app"
npm install --production

# 3. 构建前端
echo "🏗️  构建前端…"
npm run build

# 4. 启动后端 (PM2)
if command -v pm2 &>/dev/null; then
  echo "🔄 PM2 重启后端…"
  pm2 delete starlume-api 2>/dev/null || true
  pm2 start mock/server.ts \
    --name starlume-api \
    --interpreter tsx \
    --cwd "$APP_DIR/starlume-app" \
    --env "NODE_ENV=production"
  pm2 save
else
  echo "⚠️  PM2 未安装，使用 nohup 启动"
  echo "建议: npm install -g pm2"
  nohup npx tsx mock/server.ts > /var/log/starlume-api.log 2>&1 &
  echo "PID: $!"
fi

# 5. Nginx 配置
echo ""
echo "📋 Nginx 配置示例 (复制到 /etc/nginx/sites-available/starlume):"
cat << 'NGINX'
server {
    listen 80;
    server_name your-domain.com;

    root /opt/starlume/starlume-app/dist;
    index index.html;

    # SPA 路由: 所有非文件请求回退到 index.html
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API 代理到后端
    location /api/ {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_cache_bypass $http_upgrade;
    }
}
NGINX

echo ""
echo "✅ 部署完成！"
echo "   前端: http://your-domain.com"
echo "   后端: http://127.0.0.1:3001"
echo "   API:  http://your-domain.com/api/v1/health"
echo ""
echo "🔑 测试账号: admin / admin123"
echo ""
echo "下一步:"
echo "  1. 修改 Nginx 配置中的 your-domain.com"
echo "  2. sudo ln -s /etc/nginx/sites-available/starlume /etc/nginx/sites-enabled/"
echo "  3. sudo nginx -t && sudo systemctl reload nginx"
echo "  4. pm2 status  # 查看后端状态"
