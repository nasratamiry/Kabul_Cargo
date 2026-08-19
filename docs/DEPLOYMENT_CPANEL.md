# Kabul Cargo — cPanel Production Deployment

**Domain:** kabulcargo.com  
**Stack:** Next.js 14 (frontend) + Django REST API (backend)

This document covers production-ready configuration, security, and step-by-step deployment on cPanel shared hosting with **Node.js App** and **Setup Python App**.

---

## Table of contents

1. [Prerequisites](#1-prerequisites)
2. [Architecture overview](#2-architecture-overview)
3. [Phase 1 — Node.js (frontend)](#3-phase-1--nodejs-frontend)
4. [Phase 2 — Backend (Django)](#4-phase-2--backend-django)
5. [Phase 3 — Security & HTTPS](#5-phase-3--security--https)
6. [Phase 4 — Validation](#6-phase-4--validation)
7. [Folder structure for upload](#7-folder-structure-for-upload)
8. [Troubleshooting](#8-troubleshooting)

---

## 1. Prerequisites

- cPanel account with:
  - **Node.js App** (or Passenger for Node) — Node 18.x or 20.x
  - **Setup Python App** (or Passenger for Python) — Python 3.10+
  - **MySQL** database created via cPanel
- Domain **kabulcargo.com** (and optionally **www.kabulcargo.com**) pointed to the server.
- Backend API reachable at **https://kabulcargo.com/api/v1** (either same server via proxy or subdomain).

See **docs/CPANEL_NODEJS_VALIDATION_REPORT.md** for Node.js version and limitations.

---

## 2. Architecture overview

| Component | URL | Technology |
|-----------|-----|------------|
| Frontend | https://kabulcargo.com | Next.js 14 (Node.js App) |
| Backend API | https://kabulcargo.com/api/v1 | Django + DRF (Python App) |

Typical cPanel setup:

- **Application Root** for Node.js = directory containing the Next.js app (e.g. `kabulcargo_web` or `public_html/next`).
- **Application Root** for Python = directory containing `manage.py` and `config/` (e.g. `kabulcargo_api`).
- Apache/Nginx proxies:
  - `kabulcargo.com` → Node.js app (port assigned by cPanel)
  - `kabulcargo.com/api` → Python app (or separate subdomain, then CORS as needed)

If API is on the same domain under `/api`, configure the proxy so `/api/v1/` is forwarded to the Python app.

---

## 3. Phase 1 — Node.js (frontend)

### 3.1 Local build (recommended)

Run on your machine (Node 18+):

```bash
cd KabulCargoWebsite

# Set production env (or use .env.production.local)
export NEXT_PUBLIC_SITE_URL=https://kabulcargo.com
export NEXT_PUBLIC_API_BASE_URL=https://kabulcargo.com/api/v1

npm ci
npm run build
npm run start
# Test at http://localhost:3000 then stop
```

### 3.2 Upload to server

Upload the **entire** `KabulCargoWebsite` folder (including `.next`, `node_modules`, `package.json`, `public`) to the directory that will be the **Application Root** for the Node.js app (e.g. `~/kabulcargo_web` or `~/public_html/next`).

Alternatively, upload source only and run on server (if cPanel allows):

```bash
cd /path/to/Application/Root
npm ci --production=false
npm run build
```

### 3.3 cPanel Node.js App configuration

1. **Setup Node.js App** (or **Node.js App Manager**).
2. **Node.js version:** 18.x or 20.x.
3. **Application root:** Path to the folder that contains `package.json` and `server.js` or that you run `npm start` from (e.g. `kabulcargo_web`).
4. **Application URL:** `https://kabulcargo.com` (or the domain you use for the frontend).
5. **Application startup file:** Leave default or set start command to **`npm start`** (runs `next start`).
6. **Environment variables** (in cPanel UI for the Node app):
   - `NEXT_PUBLIC_SITE_URL` = `https://kabulcargo.com`
   - `NEXT_PUBLIC_API_BASE_URL` = `https://kabulcargo.com/api/v1`
7. Save and **Start** (or Restart) the application.

### 3.4 Frontend env summary

| Variable | Production value |
|----------|------------------|
| `NEXT_PUBLIC_SITE_URL` | https://kabulcargo.com |
| `NEXT_PUBLIC_API_BASE_URL` | https://kabulcargo.com/api/v1 |

All API calls and SEO (sitemap, canonical, hreflang) use these; no UI or feature changes required.

---

## 4. Phase 2 — Backend (Django)

### 4.1 Dependencies

Ensure the server (or virtualenv) has:

- Python 3.10+
- `mysqlclient` (for MySQL)
- Packages from `requirements.txt` (e.g. `Django`, `djangorestframework`, `django-cors-headers`, `python-decouple`, `drf-spectacular`, `django-filter`, `djangorestframework-simplejwt`, `whitenoise`, `gunicorn` or `uwsgi` if needed by host).

### 4.2 Production settings

Use production settings module:

- Set in environment (cPanel **Setup Python App** → Environment variables):
  - `DJANGO_SETTINGS_MODULE` = `config.settings_production`

Or in `config/wsgi.py` (temporary override for production only):

```python
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings_production')
```

### 4.3 .env on server

Copy **KabulCargoBackend/.env.production.example** to **KabulCargoBackend/.env** on the server and fill in:

- `SECRET_KEY` (long random string)
- `ALLOWED_HOSTS=kabulcargo.com,www.kabulcargo.com`
- `CORS_ALLOWED_ORIGINS=https://kabulcargo.com,https://www.kabulcargo.com`
- MySQL: `DATABASE_NAME`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_HOST`, `DATABASE_PORT`
- Email and other options as needed

### 4.4 Database

1. Create MySQL database and user in cPanel.
2. Run migrations:

```bash
cd /path/to/KabulCargoBackend
source venv/bin/activate   # or use cPanel’s Python app venv
export DJANGO_SETTINGS_MODULE=config.settings_production
python manage.py migrate
```

### 4.5 Static and media

```bash
python manage.py collectstatic --noinput
```

- **STATIC_ROOT** and **MEDIA_ROOT** are set in `config/settings.py` (and inherited by `settings_production`). Ensure the app has write access to **MEDIA_ROOT** (e.g. `media/`) for uploads.
- **Serving in production:** When `DEBUG=False`, Django does not serve static/media. Use one of:
  - **WhiteNoise:** Already in middleware; serves files from STATIC_ROOT at STATIC_URL. Ensure `collectstatic` has run.
  - **Media:** Configure the web server (Apache/Nginx) or cPanel to alias **MEDIA_URL** (e.g. `/media/`) to **MEDIA_ROOT**, or use a separate app/server for uploads.

### 4.6 WSGI entry (Setup Python App)

- **Application root:** Directory containing `manage.py` (e.g. `KabulCargoBackend`).
- **WSGI file:** Use either:
  - `config/wsgi.py` with callable **`application`**, or
  - **`passenger_wsgi.py`** in the application root (provided in repo; loads `config.settings_production` by default).
- Set **`DJANGO_SETTINGS_MODULE`** = **`config.settings_production`** in the app environment if not using `passenger_wsgi.py`.

Start or restart the Python app after saving.

### 4.7 Health check

- **URL:** https://kabulcargo.com/api/v1/health/
- **Expected:** JSON with `"status": "ok"`, `"database": "connected"`, `"cache": "working"` (or equivalent). Use this to confirm API is live.

---

## 5. Phase 3 — Security & HTTPS

- **HTTPS:** Enforce at cPanel/domain (SSL) or proxy. Optionally set `SECURE_SSL_REDIRECT=True` in production .env if Django is behind HTTPS.
- **Headers:** Next.js already sends `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`. Django adds `SECURE_BROWSER_XSS_FILTER`, `SECURE_CONTENT_TYPE_NOSNIFF`, `X_FRAME_OPTIONS` (see `config/settings.py` and `config/settings_production.py`).
- **Rate limiting:** Django REST throttling is configured (anon/user/quote_submit). No change required for deployment.
- **Secrets:** Never commit `.env` or production `SECRET_KEY`; use cPanel env vars or server-only files.

---

## 6. Phase 4 — Validation

Before go-live:

1. **Local production build:**  
   `NEXT_PUBLIC_API_BASE_URL=https://kabulcargo.com/api/v1` and `NEXT_PUBLIC_SITE_URL=https://kabulcargo.com` → `npm run build` && `npm run start` — no console errors, all routes work.
2. **API:**  
   Open https://kabulcargo.com/api/v1/health/ — returns 200 and `"status": "ok"`.
3. **Frontend:**  
   Open https://kabulcargo.com — home, /en, /fa, /ps, /services, /news, /projects load; no hydration errors.
4. **SEO:**  
   https://kabulcargo.com/sitemap.xml and https://kabulcargo.com/robots.txt load; meta tags and hreflang present (check one localized page).
5. **Images:**  
   All images use `next/image` with `alt`; remote images from API (e.g. media) use allowed host in `next.config.js` (kabulcargo.com, www.kabulcargo.com).

Use **docs/DEPLOYMENT_CHECKLIST.md** for the full checklist.

---

## 7. Folder structure for upload

Suggested layout on server (paths depend on your cPanel):

```
home/your_user/
├── kabulcargo_web/          # Node.js App root (Next.js)
│   ├── .next/
│   ├── node_modules/
│   ├── public/
│   ├── package.json
│   ├── next.config.js
│   └── ...
│
├── kabulcargo_api/          # Python App root (Django)
│   ├── config/
│   │   ├── settings.py
│   │   ├── settings_production.py
│   │   ├── wsgi.py
│   │   └── ...
│   ├── apps/
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env                 # From .env.production.example
│   ├── staticfiles/         # After collectstatic
│   └── media/               # Uploads (writable)
```

Exact names (e.g. `kabulcargo_web`, `kabulcargo_api`) depend on how you create the Node and Python apps in cPanel.

---

## 8. Troubleshooting

| Issue | Check |
|-------|--------|
| 502 Bad Gateway (Node) | Node version 18+; `npm start` runs and listens on the port cPanel expects; env vars set. |
| 502 (Python) | `DJANGO_SETTINGS_MODULE=config.settings_production`; `.env` present; `python manage.py check` passes. |
| CORS errors | Backend `CORS_ALLOWED_ORIGINS` includes `https://kabulcargo.com` (and www if used). |
| API 404 | Proxy forwards `/api/v1/` to the Python app; `ALLOWED_HOSTS` includes your domain. |
| Static/media 404 | `collectstatic` run; web server or cPanel serves STATIC_ROOT and MEDIA_ROOT. |
| Sitemap/robots 404 | Next.js serves `/sitemap.xml` and `/robots.txt`; no rewrite rule stripping them. |

---

## Quick reference

- **Node.js report:** docs/CPANEL_NODEJS_VALIDATION_REPORT.md  
- **Frontend env example:** KabulCargoWebsite/.env.production.example  
- **Backend env example:** KabulCargoBackend/.env.production.example  
- **Django production settings:** KabulCargoBackend/config/settings_production.py  
- **Checklist:** docs/DEPLOYMENT_CHECKLIST.md  
