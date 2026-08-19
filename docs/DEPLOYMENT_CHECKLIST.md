# Kabul Cargo — Production Deployment Checklist

Use this before and after deploying to cPanel (kabulcargo.com).

---

## Pre-deployment (local)

### Frontend (Next.js)

- [ ] `NEXT_PUBLIC_SITE_URL=https://kabulcargo.com` and `NEXT_PUBLIC_API_BASE_URL=https://kabulcargo.com/api/v1` set (e.g. in `.env.production.local` or env).
- [ ] `npm ci` then `npm run build` — build succeeds.
- [ ] `npm run start` — app runs; no console errors in browser.
- [ ] All routes load: `/`, `/en`, `/fa`, `/ps`, `/about`, `/services`, `/news`, `/projects`, `/contact`, `/quote`, `/network`, and at least one `/services/[slug]`, `/news/[slug]`, `/projects/[slug]`.
- [ ] No hydration errors (check browser console).
- [ ] Images load and have `alt` attributes (no raw `<img>` without alt).
- [ ] API calls use backend (check Network tab for `/api/v1/` when viewing pages that fetch data).

### Backend (Django)

- [ ] `DJANGO_SETTINGS_MODULE=config.settings_production` (or equivalent).
- [ ] `.env` populated from `.env.production.example` (SECRET_KEY, ALLOWED_HOSTS, CORS, DB, etc.).
- [ ] `python manage.py check` — no errors.
- [ ] `python manage.py migrate` — applied.
- [ ] `python manage.py collectstatic --noinput` — runs.
- [ ] Health: `GET /api/v1/health/` returns 200 and `"status": "ok"`.

### SEO & security (no UI change)

- [ ] `/sitemap.xml` returns valid sitemap (from Next.js).
- [ ] `/robots.txt` returns valid robots (from Next.js).
- [ ] Meta tags and canonical/hreflang present on at least one page (view source).
- [ ] Next.js security headers present: X-Frame-Options, X-Content-Type-Options, Referrer-Policy.
- [ ] Django rate limiting / throttling enabled (default in settings).

---

## cPanel — Node.js App (frontend)

- [ ] Node.js version 18.x or 20.x selected.
- [ ] Application root points to folder with `package.json` and built `.next`.
- [ ] Start command: `npm start` (or equivalent for `next start`).
- [ ] Env vars: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_BASE_URL` set for production.
- [ ] Application started/restarted; no 502 on the frontend domain.

---

## cPanel — Python App (backend)

- [ ] Python app created; application root = directory containing `manage.py`.
- [ ] Virtualenv or interpreter has all dependencies from `requirements.txt` (including `mysqlclient`).
- [ ] `DJANGO_SETTINGS_MODULE=config.settings_production` set in environment.
- [ ] `.env` file present and filled (SECRET_KEY, ALLOWED_HOSTS, CORS, DB credentials).
- [ ] Migrations run; `collectstatic` run; MEDIA_ROOT writable.
- [ ] WSGI entry: `config.wsgi.application` (or `config/wsgi.py` with callable `application`).
- [ ] Application started/restarted; `/api/v1/health/` returns 200.

---

## Proxy / domain

- [ ] Domain kabulcargo.com (and www if used) points to server.
- [ ] SSL enabled for kabulcargo.com (and www).
- [ ] Frontend URL (e.g. https://kabulcargo.com) proxies to Node.js app port.
- [ ] API URL (e.g. https://kabulcargo.com/api/v1) proxies to Python app (if same domain).

---

## Post-deployment

- [ ] https://kabulcargo.com loads (no mixed content, no console errors).
- [ ] https://kabulcargo.com/api/v1/health/ returns `{"status":"ok",...}`.
- [ ] Localization works: switch locale (en/fa/ps); URLs and content update.
- [ ] Dynamic routes: open a news/project/service by slug — page and data load.
- [ ] Forms: contact/quote submit without CORS or 403 errors.
- [ ] Sitemap: https://kabulcargo.com/sitemap.xml loads.
- [ ] Robots: https://kabulcargo.com/robots.txt loads.
- [ ] No removal of essential features; behavior matches local production run.

---

## Optional (security / performance)

- [ ] HTTPS redirect enforced at proxy or Django (`SECURE_SSL_REDIRECT` if desired).
- [ ] CSP configured at reverse proxy or cPanel (avoid blocking Next.js scripts if using strict CSP).
- [ ] Logging/monitoring: Django logs and cPanel logs reviewed for errors.
- [ ] Memory: Node and Python app within cPanel limits (no OOM).

---

**When all items are checked, the deployment is ready for production use.**
