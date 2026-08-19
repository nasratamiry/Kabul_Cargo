# Next.js Frontend — Production Deployment (cPanel)

Build is done **on your local machine** (Node 20). Only the production output is uploaded to cPanel. The server runs the standalone Node server and does not run `npm run build`.

---

## 1. Prerequisites

- **Local:** Node.js 20+ (`node -v`)
- **Server:** cPanel with Node.js 20 selected for the application

---

## 2. Environment Variables

Use `NEXT_PUBLIC_` so the frontend can read them at build and runtime.

| Variable | Example | Purpose |
|----------|---------|--------|
| `NEXT_PUBLIC_SITE_URL` | `https://kabulcargo.com` | Canonical site URL (no trailing slash) |
| `NEXT_PUBLIC_API_BASE_URL` | `https://kabulcargo.com/api/v1` | Django REST API base URL |

**Local production build:** create `.env.production.local` in `frontend/` (or set env vars in the shell before `npm run build`).

**cPanel:** set the same variables in the Node.js Application → Environment Variables.

---

## 3. Production Build (Local)

From the project root or `frontend/`:

```bash
cd frontend
npm ci
npm run build
```

Optional, if the build runs out of memory:

```bash
set NODE_OPTIONS=--max-old-space-size=2048
npm run build
```

- `next build` runs **without** type-check or lint (configured in `next.config.js` for low-memory).
- Build also disables **Next font optimization** by default (to avoid build-time `fetch()` failures when downloading Google Fonts via `next/font/google`). If you want to re-enable it, set `NEXT_DISABLE_FONT_OPTIMIZATION=0` before building.
- `postbuild` runs automatically and copies `public/` and `.next/static/` into `.next/standalone/`.

---

## 4. Test Standalone Locally

```bash
cd frontend
node .next/standalone/server.js
```

Or:

```bash
npm run start:standalone
```

By default the server listens on port 3000. Open http://localhost:3000 and confirm the site and API calls work.

---

## 5. Files/Folders to Upload to the Server

Upload **only** the contents of **`.next/standalone/`** (after the build and postbuild copy). That folder is self-contained and does not need the full repo or `node_modules` at the project root.

**Upload this folder (and its contents):**

```
frontend/.next/standalone/
```

After postbuild, `standalone` contains:

- `server.js` — entry point
- `node_modules/` — minimal production deps (created by Next)
- `.next/` — build output (includes `static/` after postbuild)
- `public/` — static assets (copied by postbuild)

**Recommended:** zip `standalone` locally, upload the zip to the server, then unzip into the directory that cPanel Node.js app uses as “Application root”.

**Do not upload:**

- `frontend/node_modules/` (root)
- `frontend/.next/` (except the contents that are already inside `standalone`)
- `frontend/src/`, `frontend/public/` (they are not needed at runtime; `public` is already copied into `standalone`)
- `.env*.local` (use cPanel env vars instead)

---

## 6. Run on cPanel

1. In cPanel → **Setup Node.js App** (or **Application Manager**):
   - Set **Application root** to the directory where you extracted the **standalone** contents (so `server.js` is in that directory).
   - Set **Node version** to 20.
   - Set environment variables: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_BASE_URL`.

2. **Start command:**

   ```bash
   node server.js
   ```

3. Set **Application URL** to your domain (e.g. `https://kabulcargo.com`) and ensure the app is started and the URL is pointed to this Node app (e.g. via subdomain or document root).

---

## 7. Summary

| Step | Where | Command / Action |
|------|--------|-------------------|
| Build | Local | `cd frontend && set NODE_ENV=production && npm run build` |
| Test | Local | `node .next/standalone/server.js` |
| Upload | → Server | Contents of `frontend/.next/standalone/` only |
| Run | Server | `node server.js` (from the folder that contains `server.js`) |

Type-check and lint are disabled during `next build` to keep memory use low; run `npm run lint` and your TypeScript check separately when needed.

---

## 8. Troubleshooting

### `TypeError: fetch failed` / `ERR_SSL_WRONG_VERSION_NUMBER` during build

These errors are usually **non-fatal** — the build still completes. Common causes:

1. **Backend not running or unreachable**  
   During build, pages that fetch from the API (services, news, projects, sitemap) call `NEXT_PUBLIC_API_BASE_URL`. If that URL is `http://localhost:8000` and the Django backend is not running, or a proxy/antivirus alters the connection, you may see SSL/network errors. The app falls back to static content where possible.

2. **Using production URL for local build**  
   To build for production without the backend running locally, create `.env.production.local` in `frontend/` with:
   ```bash
   NEXT_PUBLIC_SITE_URL=https://kabulcargo.com
   NEXT_PUBLIC_API_BASE_URL=https://kabulcargo.com/api/v1
   ```
   Ensure the production API is reachable from your build machine, or the same fetch errors may occur (and again, the build usually still succeeds).

3. **Font fetches**  
   The build script disables Next font optimization (`NEXT_DISABLE_FONT_OPTIMIZATION=1`) to avoid fetching Google Fonts during build. If you still see font-related fetch errors, you can switch to `next/font/local` with self-hosted font files.
