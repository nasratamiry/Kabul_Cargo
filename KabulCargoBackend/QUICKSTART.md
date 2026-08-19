# Quick Start Guide

Get your logistics API running in 5 minutes!

## Prerequisites

- Python 3.10 or higher
- PostgreSQL 13+ or SQLite (for development)
- Redis 6+ (optional, for caching)

## Option 1: Quick Development Setup (SQLite + No Redis)

### 1. Install Dependencies

```bash
cd KabulCargoWebBackend
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
```

### 2. Configure for SQLite (Quick Development)

Create `.env` file:

```env
SECRET_KEY=dev-secret-key-change-in-production
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```

Update `config/settings.py` to use SQLite (temporary):

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}
```

Comment out Redis cache in `config/settings.py`:

```python
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.locmem.LocMemCache',
    }
}
```

### 3. Initialize Database

```bash
python manage.py migrate
python manage.py createsuperuser
python setup.py
```

### 4. Run Server

```bash
python manage.py runserver
```

**Done!** 🎉 

- API: http://localhost:8000/api/v1/
- Admin: http://localhost:8000/admin/
- Swagger: http://localhost:8000/swagger/
- Health: http://localhost:8000/api/v1/health/

## Option 2: Docker Setup (Recommended for Production-like Environment)

### 1. Install Docker & Docker Compose

Download from: https://www.docker.com/get-started

### 2. Start All Services

```bash
cd KabulCargoWebBackend
docker-compose up -d
```

### 3. Initialize Database

```bash
docker-compose exec web python manage.py migrate
docker-compose exec web python manage.py createsuperuser
docker-compose exec web python setup.py
```

**Done!** 🎉

- API: http://localhost:8000/api/v1/
- Admin: http://localhost:8000/admin/
- Swagger: http://localhost:8000/swagger/

## Option 3: Full Production Setup (PostgreSQL + Redis)

### 1. Install PostgreSQL and Redis

**Windows:**
- PostgreSQL: https://www.postgresql.org/download/windows/
- Redis: https://github.com/microsoftarchive/redis/releases

**Linux:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib redis-server
```

**Mac:**
```bash
brew install postgresql redis
brew services start postgresql
brew services start redis
```

### 2. Create Database

```bash
# Access PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE logistics_db;
CREATE USER logistics_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE logistics_db TO logistics_user;
\q
```

### 3. Setup Project

```bash
cd KabulCargoWebBackend
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
```

### 4. Configure Environment

Create `.env` file:

```env
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DATABASE_NAME=logistics_db
DATABASE_USER=logistics_user
DATABASE_PASSWORD=your_password
DATABASE_HOST=localhost
DATABASE_PORT=5432

REDIS_HOST=localhost
REDIS_PORT=6379

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
DEFAULT_FROM_EMAIL=noreply@logistics.com
```

### 5. Initialize Database

```bash
python manage.py migrate
python manage.py createsuperuser
python setup.py
```

### 6. Run Server

```bash
python manage.py runserver
```

**Done!** 🎉

## First Steps After Installation

### 1. Access Admin Panel

Go to: http://localhost:8000/admin/

Login with your superuser credentials.

### 2. Add Sample Data

Create content through admin panel:

- **Company Settings**: Already created by `setup.py`
- **Services**: Add your logistics services
- **Team Members**: Add your team
- **News Articles**: Create some news posts
- **Partners**: Add partner companies
- **Projects**: Showcase your projects

### 3. Test API Endpoints

```bash
# Health check
curl http://localhost:8000/api/v1/health/

# Get company settings
curl http://localhost:8000/api/v1/settings/

# Get news (after adding some)
curl http://localhost:8000/api/v1/news/?limit=3
```

### 4. View API Documentation

- **Swagger UI**: http://localhost:8000/swagger/
- **ReDoc**: http://localhost:8000/redoc/

## Mobile App / Frontend Integration

### API Base URL

```
http://localhost:8000/api/v1/
```

### Example: React/Next.js Integration

```javascript
const API_BASE_URL = 'http://localhost:8000/api/v1';

// Fetch news for homepage
async function getHomePageNews() {
  const response = await fetch(`${API_BASE_URL}/news/?limit=3`);
  const data = await response.json();
  return data.results;
}

// Submit contact form
async function submitContact(formData) {
  const response = await fetch(`${API_BASE_URL}/contact/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  });
  return response.json();
}
```

### Example: Flutter/Mobile Integration

```dart
import 'package:http/http.dart' as http;
import 'dart:convert';

class ApiService {
  static const String baseUrl = 'http://localhost:8000/api/v1';
  
  Future<List<dynamic>> getNews({int limit = 3}) async {
    final response = await http.get(
      Uri.parse('$baseUrl/news/?limit=$limit')
    );
    
    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      return data['results'];
    }
    throw Exception('Failed to load news');
  }
}
```

## Troubleshooting

### Port 8000 Already in Use

```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8000 | xargs kill -9
```

### PostgreSQL Connection Error

- Verify PostgreSQL is running: `sudo systemctl status postgresql`
- Check credentials in `.env` file
- Verify database exists: `psql -U postgres -l`

### Redis Connection Error

- Start Redis: `redis-server` or `sudo systemctl start redis`
- Test connection: `redis-cli ping` (should return PONG)
- Temporary fix: Use local memory cache (see Option 1)

### Migration Errors

```bash
# Reset migrations (development only!)
python manage.py migrate --fake-initial

# Or delete db.sqlite3 and re-run migrations
rm db.sqlite3
python manage.py migrate
```

### CORS Errors from Frontend

Add your frontend URL to `config/settings.py`:

```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",  # React
    "http://localhost:8080",  # Vue
    "http://localhost:4200",  # Angular
]
```

## Next Steps

1. **Customize Models**: Modify models in `apps/*/models.py`
2. **Add Custom Endpoints**: Create new views in `apps/*/views.py`
3. **Configure Email**: Setup SMTP for contact form notifications
4. **Deploy**: See `DEPLOYMENT.md` for production deployment
5. **Test API**: Use `API_TESTING.md` for comprehensive testing

## Useful Commands

```bash
# Create new migration
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Collect static files
python manage.py collectstatic

# Django shell
python manage.py shell

# Check for issues
python manage.py check

# Run tests
python manage.py test
```

## Support

- Documentation: See README.md
- API Testing: See API_TESTING.md
- Deployment: See DEPLOYMENT.md

---

**Happy coding! 🚀**
