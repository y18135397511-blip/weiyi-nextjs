# Database Migration & Deployment Guide

## Prerequisites on Alibaba Cloud Server

1. **Install Node.js 20+**
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

2. **Install PostgreSQL**
```bash
sudo apt-get update
sudo apt-get install -y postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

3. **Create Database and User**
```bash
sudo -u postgres psql
```
```sql
CREATE USER weiyi WITH PASSWORD 'your_password';
CREATE DATABASE weiyi OWNER weiyi;
\q
```

## Deploy Backend

```bash
cd /path/to/weiyi/server

# Install dependencies
npm install

# Set environment variables
cp .env.example .env
# Edit .env with your production values

# Run migrations
npm run db:migrate

# Start server (use PM2 for production)
npm install -g pm2
pm2 start dist/index.js --name weiyi-api
pm2 save
pm2 startup
```

## Deploy Frontend (Next.js)

```bash
cd /path/to/weiyi

# Build
npm run build

# Serve with Nginx
# Copy nginx.conf to /etc/nginx/sites-available/weiyi
sudo ln -s /etc/nginx/sites-available/weiyi /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## Nginx Configuration

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        root /path/to/weiyi/out;
        try_files $uri $uri.html $uri/ =404;
    }

    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## iOS Build (On Mac)

```bash
# Copy project to Mac
scp -r user@your-server:/path/to/weiyi ~/weiyi

cd ~/weiyi
npx cap add ios
npx cap sync ios

# Open in Xcode
npx cap open ios
# In Xcode: Product > Archive > Distribute
```