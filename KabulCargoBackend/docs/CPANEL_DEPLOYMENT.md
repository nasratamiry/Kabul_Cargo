# Kabul Cargo API — cPanel Production Deployment

**Subdomain:** `api.kabulcargo.com`  
**Stack:** Django + Passenger (Python App) + MySQL, HTTPS, no Docker/Nginx.

**Note:** Backend apps kept: News, Projects, Services, Contact, Core (settings/health), Quotes. There is no separate "Network" app in this codebase.

---

## 1. Folder structure (upload to cPanel)

Upload the backend so the **application root** (where `passenger_wsgi.py` lives) is the folder cPanel will use for the Python app. Suggested layout:

```
~/kabulcargo_api/          ← Application root (set this in cPanel Python App)
├── passenger_wsgi.py      ← Entry point
├── config/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   ├── api_urls.py
│   ├── wsgi.py
│   ├── exceptions.py
│   ├── middleware.py
│   ├── throttling.py
│   └── ...
├── apps/
│   ├── core/
│   ├── news/
│   ├── projects/
│   ├── services/
│   ├── contact/
│   └── quotes/
├── manage.py
├── requirements.txt
├── .env                  ← Create on server (do not commit)
├── staticfiles/          ← Created by collectstatic
├── media/                ← Optional; create if using uploads
└── logs/                 ← Created at runtime
```

Exclude from upload: `__pycache__`, `*.pyc`, `db.sqlite3`, `.git`, `venv` (create venv on server).

---

## 2. Steps to deploy

### 2.1 Create MySQL database (cPanel)

1. **MySQL® Databases** → Create Database  
   - Name: e.g. `cpaneluser_kabulcargo`  
   - Note the full name (with prefix).

2. **Create User**  
   - User: e.g. `cpaneluser_api`  
   - Strong password; save it.

3. **Add User to Database**  
   - User: `cpaneluser_api`  
   - Database: `cpaneluser_kabulcargo`  
   - **All Privileges** → Add.

### 2.2 Create Python App (cPanel)

1. **Setup Python App** (or **Application Manager** → Python).
2. **Create Application**  
   - **Python version:** 3.10 or 3.11 (match your dev).  
   - **Application root:** e.g. `kabulcargo_api` (folder containing `passenger_wsgi.py`).  
   - **Application URL:** subdomain → `api.kabulcargo.com` (or your subdomain).  
   - **Application startup file:** `passenger_wsgi.py`.  
   - **Application entry point:** `application`.
3. After creation, note the **virtual environment path** (e.g. `~/virtualenv/kabulcargo_api/3.10`).

### 2.3 Environment variables (cPanel Python App)

In the Python App → **Configuration** → **Environment variables**, add:

| Variable | Value (example) |
|----------|------------------|
| `SECRET_KEY` | Long random string (e.g. 50+ chars) |
| `DEBUG` | `False` |
| `ALLOWED_HOSTS` | `api.kabulcargo.com` |
| `CORS_ALLOWED_ORIGINS` | `https://kabulcargo.com` |
| `SECURE_SSL_REDIRECT` | `True` |
| `USE_SQLITE` | `False` |
| `DB_NAME` | `cpaneluser_kabulcargo` |
| `DB_USER` | `cpaneluser_api` |
| `DB_PASSWORD` | (your DB user password) |
| `DB_HOST` | `localhost` |
| `DB_PORT` | `3306` |
| `USE_REDIS` | `False` (unless Redis is installed) |
| `DATABASE_CONN_MAX_AGE` | `60` |

Optional (email): `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USE_TLS`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, `CONTACT_EMAIL_RECIPIENT`.

### 2.4 Install dependencies

SSH (or cPanel Terminal):

```bash
cd ~/kabulcargo_api
source ~/virtualenv/kabulcargo_api/3.10/bin/activate
pip install -r requirements.txt
```

If `mysqlclient` fails, install system MySQL dev headers first (e.g. `yum install mysql-devel` or ask host).

### 2.5 Migrate and static files

```bash
python manage.py migrate
python manage.py collectstatic --noinput
```

Create superuser for admin:

```bash
python manage.py createsuperuser
```

### 2.6 Restart app

In cPanel → **Setup Python App** → your app → **Restart**.

---

## 3. WSGI configuration (Passenger)

cPanel uses `passenger_wsgi.py` in the application root. No extra Nginx/reverse proxy config needed.

**passenger_wsgi.py** (already in repo):

```python
import os
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
from config.wsgi import application
```

Ensure the Python App points to this file and entry point `application`.

---

## 4. Post-deployment testing checklist

- [ ] **Health:** `https://api.kabulcargo.com/api/v1/health/` → `{"status":"ok"}`  
- [ ] **Admin:** `https://api.kabulcargo.com/admin/` — login with superuser, no 500 errors  
- [ ] **API (public):** e.g. `https://api.kabulcargo.com/api/v1/news/`, `.../api/v1/services/`, `.../api/v1/projects/` return JSON  
- [ ] **CORS:** From browser on `https://kabulcargo.com`, requests to `https://api.kabulcargo.com` are not blocked  
- [ ] **HTTPS:** HTTP redirects to HTTPS; no mixed-content warnings  
- [ ] **Contact/Quote:** Submit contact or quote form from frontend; check email or DB  
- [ ] **Rate limiting:** Many rapid requests to one endpoint → 429 with message  
- [ ] **Errors:** Trigger 404/500 — response is JSON with `success: false`, no stack trace in body  

---

## 5. Optional: Run with Gunicorn (if supported)

If cPanel allows a custom start command instead of Passenger:

```bash
gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 2
```

Otherwise, Passenger alone is sufficient.

---

## 6. Troubleshooting

- **500 with no body:** Check `~/kabulcargo_api/logs/api.log` and Passenger error log in cPanel.  
- **Static/Admin CSS missing:** Run `python manage.py collectstatic --noinput` and ensure Python App static alias points to `staticfiles` if required.  
- **DB connection failed:** Verify `DB_*` env vars and that MySQL user has privileges on the database.  
- **SECRET_KEY error:** Ensure `SECRET_KEY` is set in the Python App environment variables.
