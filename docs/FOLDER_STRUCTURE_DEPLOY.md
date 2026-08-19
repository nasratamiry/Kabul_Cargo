# Ready-to-upload folder structure (cPanel)

Use this as the target layout on the server. Folder names can match your cPanel app names.

---

## Frontend (Node.js App root)

Upload **KabulCargoWebsite** (or its contents) to the directory set as **Application Root** in cPanel Node.js App.

```
KabulCargoWebsite/          ← Application Root for Node.js App
├── .next/                  ← Required (from npm run build)
├── node_modules/           ← Required (from npm ci / npm install)
├── public/
│   └── images/
├── src/
├── package.json
├── package-lock.json
├── next.config.js
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── .env.production.local   ← Optional; or set env in cPanel UI
```

Do **not** upload: `.env.local` (dev), `.git`, `.cursor`, `*.log`.

---

## Backend (Python App root)

Upload **KabulCargoBackend** (or its contents) to the directory set as **Application Root** in cPanel Setup Python App.

```
KabulCargoBackend/          ← Application Root for Python App
├── config/
│   ├── settings.py
│   ├── settings_production.py
│   ├── wsgi.py
│   ├── urls.py
│   ├── api_urls.py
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
├── .env                    ← From .env.production.example (do not commit)
├── staticfiles/             ← Created by collectstatic on server
├── media/                   ← Writable; uploads
└── logs/                   ← Optional; for file logging
```

Do **not** upload: `.env` with dev credentials, `__pycache__`, `.git`, `db.sqlite3` (if using MySQL in production), `*.pyc`.

---

## Server layout (example)

```
home/your_cpanel_user/
├── kabulcargo_web/         ← Node.js App → points here
│   └── (KabulCargoWebsite contents)
│
├── kabulcargo_api/         ← Python App → points here
│   └── (KabulCargoBackend contents)
│
└── (other cPanel dirs)
```

---

## Build and deploy order

1. **Backend:** Upload → create venv / install deps → copy `.env` → migrate → collectstatic → configure WSGI → start app.
2. **Frontend:** Build locally with production env (or on server if supported) → upload (including `.next` and `node_modules`) → set env in cPanel → start Node app.
3. **Proxy:** Ensure domain and `/api/v1` routing as per **DEPLOYMENT_CPANEL.md**.

See **DEPLOYMENT_CPANEL.md** and **DEPLOYMENT_CHECKLIST.md** for full steps.
