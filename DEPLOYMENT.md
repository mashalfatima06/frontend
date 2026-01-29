# Deployment Guide

## Pre-Deployment Checklist

- [ ] Backend API is deployed and accessible
- [ ] Environment variables are configured
- [ ] CORS is properly configured on backend
- [ ] SSL/TLS certificates are valid
- [ ] Database is migrated and seeded
- [ ] Authentication endpoints are working
- [ ] API response format matches documentation

## Environment Configuration

Create `.env.production` file with:

```env
# Production API endpoint
NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com/api

# Optional: Analytics
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
```

## Building for Production

```bash
# Install dependencies
npm install

# Build the application
npm run build

# Start the production server
npm start
```

## Deployment Options

### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables
vercel env add NEXT_PUBLIC_API_BASE_URL
```

### Option 2: Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t erp-frontend .
docker run -p 3000:3000 -e NEXT_PUBLIC_API_BASE_URL=https://api.example.com/api erp-frontend
```

### Option 3: Traditional Server (Ubuntu/Debian)

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repository
git clone <repo-url> /var/www/erp
cd /var/www/erp

# Install dependencies
npm ci --omit=dev

# Build
npm run build

# Install PM2 for process management
sudo npm i -g pm2

# Start app
pm2 start npm --name "erp" -- start
pm2 startup
pm2 save
```

### Option 4: AWS (EC2 + CloudFront)

1. **EC2 Instance Setup**
   ```bash
   # Launch Ubuntu 22.04 instance
   # Security group: allow 3000 (app), 80/443 (nginx)
   
   ssh -i your-key.pem ubuntu@your-instance-ip
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Clone and deploy
   git clone <repo-url>
   cd erp
   npm ci --omit=dev
   npm run build
   npx pm2 start npm --name erp -- start
   ```

2. **Nginx Reverse Proxy**
   ```bash
   sudo apt-get install -y nginx
   ```
   
   Create `/etc/nginx/sites-available/erp`:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
   
   Enable and start:
   ```bash
   sudo ln -s /etc/nginx/sites-available/erp /etc/nginx/sites-enabled/
   sudo systemctl start nginx
   ```

3. **SSL with Let's Encrypt**
   ```bash
   sudo apt-get install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

### Option 5: GitHub Pages (Static Export)

Add to `next.config.js`:
```javascript
module.exports = {
  output: 'export'
}
```

Then deploy:
```bash
npm run build
# Push ./out to gh-pages branch
```

## Performance Optimization

### 1. Enable Caching
```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

location /_next/static {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 2. Gzip Compression
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss;
gzip_min_length 1000;
```

### 3. HTTP/2
```bash
# Nginx with HTTP/2
listen 443 ssl http2;
```

### 4. CDN Setup
- CloudFront (AWS)
- Cloudflare
- BunnyCDN
- Configure cache rules for static assets

## Monitoring & Logging

### Application Logs
```bash
# With PM2
pm2 logs erp
pm2 save  # Auto-restart on crash
```

### Error Tracking
Install Sentry:
```bash
npm install @sentry/nextjs
```

Configure in `pages/_app.tsx`:
```typescript
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

### Health Check
Add endpoint `src/app/api/health/route.ts`:
```typescript
export async function GET() {
  return Response.json({ status: 'ok' });
}
```

## Database Backup & Maintenance

Ensure your backend handles:
- Regular database backups
- Data retention policies
- Performance monitoring

## Rollback Strategy

```bash
# Keep previous builds
git tag v1.0.0
git checkout v1.0.0
npm run build
npm start
```

## CI/CD Pipeline Example (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - run: npm ci
      - run: npm run build
      - run: npm run lint
      
      - name: Deploy to Production
        env:
          DEPLOY_KEY: ${{ secrets.DEPLOY_KEY }}
        run: |
          npm run deploy
```

## Security Checklist for Production

- [ ] HTTPS/SSL enabled
- [ ] CORS properly configured
- [ ] Environment variables secured
- [ ] No sensitive data in git
- [ ] Rate limiting enabled
- [ ] DDoS protection (Cloudflare/AWS Shield)
- [ ] Security headers configured:
  - X-Frame-Options: DENY
  - X-Content-Type-Options: nosniff
  - X-XSS-Protection: 1; mode=block
  - Content-Security-Policy headers

Configure headers in `next.config.js`:
```javascript
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
      ],
    },
  ]
}
```

## Troubleshooting Deployment

### High Memory Usage
```bash
npm run build --size
node --max_old_space_size=4096 ./node_modules/.bin/next build
```

### Slow Cold Start
- Use Vercel's serverless optimization
- Pre-warm functions
- Optimize bundle size

### Database Connection Issues
- Check environment variables
- Verify network connectivity
- Check database firewall rules

## Post-Deployment

1. **Test all features**
   - Login functionality
   - Dashboard data loading
   - API connectivity
   - Error handling

2. **Monitor performance**
   - Application logs
   - Error tracking
   - User analytics

3. **Plan updates**
   - Schedule maintenance windows
   - Test staging environment first
   - Keep backups of previous versions

---

For more deployment options, visit [Next.js Deployment Documentation](https://nextjs.org/docs/app/building-your-application/deploying)
