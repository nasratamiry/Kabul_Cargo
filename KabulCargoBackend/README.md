# Kabul Cargo Backend API

REST API backend for the Kabul Cargo corporate logistics website. Provides content and form endpoints for the Next.js frontend.

## Tech Stack

- **Django 4.2**
- **Django REST Framework**
- **djangorestframework-simplejwt** (authentication)
- **drf-spectacular** (OpenAPI/Swagger)
- **django-cors-headers**
- **MySQL** (default) or **SQLite** (development)

## Setup

### Prerequisites

- Python 3.10+
- MySQL (or SQLite for local dev)

### 1. Create Virtual Environment

```bash
cd KabulCargoBackend
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/macOS
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Key variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `SECRET_KEY` | Django secret | (required) |
| `DEBUG` | Debug mode | `False` |
| `ALLOWED_HOSTS` | Comma-separated hosts | `localhost,127.0.0.1` |
| `CORS_ALLOWED_ORIGINS` | Frontend origins | `http://localhost:3000,...` |
| `USE_SQLITE` | Use SQLite instead of MySQL | `False` |
| `DATABASE_NAME` | DB name | `logistics_db` |
| `DATABASE_USER` | DB user | `root` |
| `DATABASE_PASSWORD` | DB password | - |
| `DATABASE_HOST` | DB host | `localhost` |
| `USE_REDIS` | Redis cache | `False` |

### 4. Migrations

```bash
python manage.py migrate
```

### 5. Seed Services (Optional)

Seed initial services (sea-freight, road-freight, etc.) to match frontend slugs:

```bash
python manage.py seed_services
```

Idempotent: skips existing slugs. Use `--dry-run` to preview.

### 6. Create Superuser

```bash
python manage.py createsuperuser
```

### 7. Run Server

```bash
python manage.py runserver
```

API base URL: **http://localhost:8000/api/v1**

## API Base URL

```
http://localhost:8000/api/v1
```

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/services/` | List services (`?lang=en`) |
| GET | `/services/<slug>/` | Service detail |
| GET | `/news/` | List news articles |
| GET | `/projects/` | List projects |
| POST | `/contact/` | Submit contact form |
| POST | `/quotes/` | Submit quote request |
| GET | `/settings/` | Company settings |
| GET | `/health/` | Health check |
| POST | `/auth/token/` | JWT obtain |
| POST | `/auth/token/refresh/` | JWT refresh |

Admin-only (JWT):

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/quotes/` | List quotes |
| PATCH | `/admin/quotes/<id>/` | Update quote status |

## Documentation

- **Swagger UI:** `/swagger/`
- **ReDoc:** `/redoc/`
- **OpenAPI schema:** `/schema/`

## App Structure

```
apps/
├── core/       # Company settings, health check
├── news/       # News articles
├── services/   # Services (with translations)
├── projects/   # Project portfolio
├── contact/    # Contact messages
└── quotes/     # Quote requests
```

## Admin Panel

Django Admin: **http://localhost:8000/admin**

- **News:** Articles with slug prepopulation, status filter
- **Services:** Services with translations inline
- **Projects:** Projects with category filter
- **Contact:** Messages with status, date hierarchy
- **Quotes:** Quote requests with editable status
- **Core:** Company settings

## Migrations

```bash
# Create migrations after model changes
python manage.py makemigrations

# Apply migrations
python manage.py migrate
```

## Production

1. Set `DEBUG=False`, configure `ALLOWED_HOSTS` and `SECRET_KEY`.
2. Use MySQL (or PostgreSQL) and Redis if desired.
3. Run `python manage.py collectstatic --noinput`.
4. Serve with Gunicorn: `gunicorn config.wsgi:application`.
