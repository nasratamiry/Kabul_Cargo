# Deployment Guide

## Quick Start with Docker

### 1. Using Docker Compose (Recommended)

```bash
# Build and start all services
docker-compose up -d

# Run migrations
docker-compose exec web python manage.py migrate

# Create superuser
docker-compose exec web python manage.py createsuperuser

# Create initial company settings
docker-compose exec web python setup.py

# View logs
docker-compose logs -f web
```

The API will be available at `http://localhost:8000`

### 2. Stop Services

```bash
docker-compose down

# Remove volumes (caution: deletes data)
docker-compose down -v
```

## Manual Deployment (Production)

### Prerequisites

- Ubuntu 20.04+ or similar Linux distribution
- PostgreSQL 13+
- Redis 6+
- Python 3.10+
- Nginx
- Supervisor (for process management)

### Step-by-Step Deployment

#### 1. Install System Dependencies

```bash
sudo apt update
sudo apt install python3-pip python3-venv nginx postgresql postgresql-contrib redis-server supervisor
```

#### 2. Setup PostgreSQL

```bash
sudo -u postgres psql

# In PostgreSQL console:
CREATE DATABASE logistics_db;
CREATE USER logistics_user WITH PASSWORD 'strong_password_here';
ALTER ROLE logistics_user SET client_encoding TO 'utf8';
ALTER ROLE logistics_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE logistics_user SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE logistics_db TO logistics_user;
\q
```

#### 3. Clone and Setup Project

```bash
cd /var/www
git clone <your-repo-url> logistics_backend
cd logistics_backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
pip install gunicorn
```

#### 4. Configure Environment

```bash
# Create .env file
nano .env
```

Add production settings:

```env
SECRET_KEY=your-very-strong-secret-key-here
DEBUG=False
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com,api.yourdomain.com

DATABASE_NAME=logistics_db
DATABASE_USER=logistics_user
DATABASE_PASSWORD=strong_password_here
DATABASE_HOST=localhost
DATABASE_PORT=5432

REDIS_HOST=localhost
REDIS_PORT=6379

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
DEFAULT_FROM_EMAIL=noreply@yourdomain.com
```

#### 5. Run Migrations and Collect Static Files

```bash
source venv/bin/activate
python manage.py migrate
python manage.py collectstatic --noinput
python manage.py createsuperuser
python setup.py
```

#### 6. Configure Gunicorn

Create `/etc/supervisor/conf.d/logistics.conf`:

```ini
[program:logistics]
directory=/var/www/logistics_backend
command=/var/www/logistics_backend/venv/bin/gunicorn config.wsgi:application --bind 127.0.0.1:8000 --workers 4 --timeout 120
user=www-data
autostart=true
autorestart=true
stderr_logfile=/var/log/logistics/gunicorn.err.log
stdout_logfile=/var/log/logistics/gunicorn.out.log

[group:logistics_group]
programs=logistics
```

Create log directory:

```bash
sudo mkdir -p /var/log/logistics
sudo chown -R www-data:www-data /var/log/logistics
sudo chown -R www-data:www-data /var/www/logistics_backend
```

Start Gunicorn:

```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start logistics
sudo supervisorctl status logistics
```

#### 7. Configure Nginx

Create `/etc/nginx/sites-available/logistics`:

```nginx
upstream logistics_backend {
    server 127.0.0.1:8000;
}

server {
    listen 80;
    server_name api.yourdomain.com;

    client_max_body_size 10M;

    location /api/ {
        proxy_pass http://logistics_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_redirect off;
    }

    location /admin/ {
        proxy_pass http://logistics_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_redirect off;
    }

    location /media/ {
        alias /var/www/logistics_backend/media/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    location /static/ {
        alias /var/www/logistics_backend/staticfiles/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    location /swagger/ {
        proxy_pass http://logistics_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /redoc/ {
        proxy_pass http://logistics_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

Enable site:

```bash
sudo ln -s /etc/nginx/sites-available/logistics /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 8. Setup SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d api.yourdomain.com
```

#### 9. Configure Redis Persistence

Edit `/etc/redis/redis.conf`:

```conf
save 900 1
save 300 10
save 60 10000
```

Restart Redis:

```bash
sudo systemctl restart redis
```

### Maintenance Commands

#### View Logs

```bash
# Application logs
sudo tail -f /var/log/logistics/gunicorn.out.log
sudo tail -f /var/log/logistics/gunicorn.err.log

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# Supervisor logs
sudo supervisorctl tail -f logistics
```

#### Restart Application

```bash
sudo supervisorctl restart logistics
```

#### Update Code

```bash
cd /var/www/logistics_backend
git pull
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --noinput
sudo supervisorctl restart logistics
```

#### Database Backup

```bash
# Backup
sudo -u postgres pg_dump logistics_db > backup_$(date +%Y%m%d_%H%M%S).sql

# Restore
sudo -u postgres psql logistics_db < backup_20240101_120000.sql
```

#### Clear Cache

```bash
redis-cli FLUSHDB
```

### Monitoring

#### Setup Log Rotation

Create `/etc/logrotate.d/logistics`:

```
/var/log/logistics/*.log {
    daily
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 www-data www-data
    sharedscripts
    postrotate
        supervisorctl restart logistics > /dev/null
    endscript
}
```

#### Check Service Status

```bash
# Application
sudo supervisorctl status logistics

# Database
sudo systemctl status postgresql

# Redis
sudo systemctl status redis

# Nginx
sudo systemctl status nginx
```

### Security Checklist

- [ ] Change default SECRET_KEY to strong random string
- [ ] Set DEBUG=False in production
- [ ] Configure proper ALLOWED_HOSTS
- [ ] Enable SSL/HTTPS with Let's Encrypt
- [ ] Setup firewall (ufw) to allow only necessary ports
- [ ] Use strong database passwords
- [ ] Configure CORS properly for your frontend domains
- [ ] Enable Redis authentication if exposed
- [ ] Regular security updates: `sudo apt update && sudo apt upgrade`
- [ ] Setup automated backups
- [ ] Configure fail2ban for SSH protection
- [ ] Use environment variables for sensitive data
- [ ] Regular log monitoring

### Performance Optimization

1. **Database Indexing**: Already configured in models
2. **Redis Caching**: Enabled for homepage endpoints (5-minute TTL)
3. **Static Files**: Served directly by Nginx
4. **Media Files**: Served with cache headers (30 days)
5. **Gunicorn Workers**: Set to 4 (adjust based on CPU cores: 2*CPU+1)
6. **PostgreSQL Connection Pooling**: Consider using PgBouncer for high traffic

### Troubleshooting

#### 502 Bad Gateway

```bash
# Check if Gunicorn is running
sudo supervisorctl status logistics

# Check Gunicorn logs
sudo tail -f /var/log/logistics/gunicorn.err.log

# Restart
sudo supervisorctl restart logistics
```

#### Database Connection Error

```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Test connection
psql -h localhost -U logistics_user -d logistics_db
```

#### Media Files Not Loading

```bash
# Check permissions
ls -la /var/www/logistics_backend/media/
sudo chown -R www-data:www-data /var/www/logistics_backend/media/
```

### Scaling Considerations

For high traffic, consider:

1. **Load Balancing**: Use multiple application servers behind a load balancer
2. **Database Replication**: Setup PostgreSQL read replicas
3. **CDN**: Use CloudFlare or AWS CloudFront for static/media files
4. **Caching Layer**: Expand Redis usage for database query caching
5. **Container Orchestration**: Migrate to Kubernetes for auto-scaling
6. **Async Workers**: Use Celery for background tasks (email sending, etc.)

---

**Deployment completed!** Your API should now be live at `https://api.yourdomain.com`
