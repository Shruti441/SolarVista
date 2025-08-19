# Volttera RMS - Production Deployment Guide

## Production Deployment Options

### Option 1: Traditional VPS/Server Deployment

#### Prerequisites
- Ubuntu 20.04+ or similar Linux distribution
- Node.js 18+ installed
- PostgreSQL 13+ database
- Nginx (for reverse proxy)
- SSL certificate (Let's Encrypt recommended)

#### Step 1: Server Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Install Nginx
sudo apt install nginx

# Install PM2 for process management
sudo npm install -g pm2
```

#### Step 2: Database Setup
```bash
# Switch to postgres user
sudo -u postgres psql

# Create database and user
CREATE DATABASE volttera_rms;
CREATE USER volttera_user WITH PASSWORD 'secure_production_password';
GRANT ALL PRIVILEGES ON DATABASE volttera_rms TO volttera_user;
\q
```

#### Step 3: Application Deployment
```bash
# Clone/upload your application
cd /var/www
sudo git clone [your-repo] volttera-rms
cd volttera-rms

# Install dependencies
sudo npm install --production

# Create production environment file
sudo nano .env
```

Production `.env` file:
```env
DATABASE_URL=postgresql://volttera_user:secure_production_password@localhost:5432/volttera_rms
NODE_ENV=production
PORT=5000
JWT_SECRET=your_super_secure_production_jwt_secret_here
```

#### Step 4: Build and Start
```bash
# Build the application
sudo npm run build

# Push database schema
sudo npm run db:push

# Start with PM2
sudo pm2 start dist/index.js --name volttera-rms
sudo pm2 startup
sudo pm2 save
```

#### Step 5: Nginx Configuration
Create `/etc/nginx/sites-available/volttera-rms`:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/volttera-rms /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### Step 6: SSL Certificate (Let's Encrypt)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### Option 2: Docker Deployment

#### Create Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm install --production

# Copy application code
COPY . .

# Build the application
RUN npm run build

# Expose port
EXPOSE 5000

# Start the application
CMD ["npm", "start"]
```

#### Create docker-compose.yml
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - DATABASE_URL=postgresql://volttera_user:secure_password@db:5432/volttera_rms
      - NODE_ENV=production
      - JWT_SECRET=your_super_secure_jwt_secret
    depends_on:
      - db
    restart: unless-stopped

  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=volttera_rms
      - POSTGRES_USER=volttera_user
      - POSTGRES_PASSWORD=secure_password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

volumes:
  postgres_data:
```

#### Deploy with Docker
```bash
# Build and start
docker-compose up -d

# Run database migrations
docker-compose exec app npm run db:push
```

### Option 3: Cloud Platform Deployment

#### Vercel (Frontend + Serverless Backend)
1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push

#### Railway (Full-Stack)
1. Connect repository to Railway
2. Add PostgreSQL database service
3. Configure environment variables
4. Deploy automatically

#### Heroku (Full-Stack)
```bash
# Install Heroku CLI and login
heroku create volttera-rms

# Add PostgreSQL addon
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main

# Run migrations
heroku run npm run db:push
```

## Security Considerations

### Environment Variables
- Use strong, unique passwords
- Generate secure JWT secrets (32+ characters)
- Never commit `.env` files to version control

### Database Security
- Use dedicated database user with minimal privileges
- Enable SSL connections in production
- Regular backups and monitoring

### Application Security
- Keep dependencies updated
- Use HTTPS in production
- Implement rate limiting
- Regular security audits

## Monitoring and Maintenance

### Health Checks
```bash
# Check application status
pm2 status
pm2 logs volttera-rms

# Check database connections
psql -U volttera_user -d volttera_rms -c "SELECT NOW();"
```

### Backup Strategy
```bash
# Database backup
pg_dump -U volttera_user volttera_rms > backup_$(date +%Y%m%d).sql

# Automated backup script
#!/bin/bash
pg_dump -U volttera_user volttera_rms | gzip > /backups/volttera_$(date +%Y%m%d_%H%M%S).sql.gz
```

### Updates
```bash
# Update application
git pull origin main
npm install
npm run build
pm2 restart volttera-rms
```

## Performance Optimization

### Database Optimization
- Add indexes for frequently queried columns
- Monitor query performance
- Consider connection pooling for high traffic

### Application Optimization
- Enable gzip compression
- Implement caching strategies
- Use CDN for static assets
- Monitor memory usage

## Troubleshooting

### Common Issues
1. **Database Connection Errors**: Check DATABASE_URL and database service status
2. **Port Already in Use**: Change PORT in .env file
3. **Build Failures**: Ensure all dependencies are installed
4. **Permission Errors**: Check file permissions and user access

### Logs
```bash
# Application logs
pm2 logs volttera-rms

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# System logs
journalctl -u nginx
```

For additional support, refer to the project documentation or contact the development team.