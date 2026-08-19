# cPanel Deployment Checklist

## Pre-upload

- [ ] `.env.example` copied to `.env` on server (or use cPanel env vars only)
- [ ] `SECRET_KEY` generated (e.g. `python -c "import secrets; print(secrets.token_urlsafe(50))"`)
- [ ] All required env vars listed in CPANEL_DEPLOYMENT.md

## On cPanel

1. [ ] Create MySQL database and user; assign user to database (All Privileges)
2. [ ] Create Python App: app root = folder with `passenger_wsgi.py`, URL = api.kabulcargo.com
3. [ ] Set environment variables (SECRET_KEY, DEBUG=False, ALLOWED_HOSTS, CORS, DB_*)
4. [ ] SSH/Terminal: `cd` to app root, activate venv, `pip install -r requirements.txt`
5. [ ] `python manage.py migrate`
6. [ ] `python manage.py collectstatic --noinput`
7. [ ] `python manage.py createsuperuser`
8. [ ] Restart Python App

## Post-deploy tests

- [ ] `https://api.kabulcargo.com/api/v1/health/` → `{"status":"ok"}`
- [ ] `https://api.kabulcargo.com/admin/` — login works
- [ ] Public API: `/api/v1/news/`, `/api/v1/services/`, `/api/v1/projects/` return JSON
- [ ] Frontend on https://kabulcargo.com can call API (CORS)
- [ ] No stack traces in API error responses
