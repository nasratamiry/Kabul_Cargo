# Next.js Frontend — Production Audit for cPanel (Node.js App)

**Audit date:** 2025-02-24  
**Scope:** KabulCargoWebsite (Next.js frontend). Analysis only; no code or UI changes.

---

## 1. Framework & Architecture

| Item | Finding |
|------|--------|
| **Exact Next.js version** | **14.2.18** (`package.json`) |
| **Router** | **App Router** only. All routes under `src/app/` (e.g. `src/app/[locale]/...`). No `pages/` directory in project source. |
| **Rendering model** | **Hybrid:** SSR + **ISR**. Server components fetch from API with `next: { revalidate: 60 }` (60s ISR). Locale layout uses `generateStaticParams` for locales; slug pages (services, news, projects) are server-rendered on demand with cached fetches. Not fully static. |
| **Middleware** | **Yes.** `src/middleware.ts` uses `next-intl` (`createMiddleware(routing)`). Matcher: `["/((?!api|trpc|_next|_vercel|.*\\..*).*)"]` — runs for all non-static pathnames. Required for locale detection/routing. |
| **Node server runtime** | **Yes.** Required for: middleware, server components, ISR, `next start`, and `next-intl` server config (`getRequestConfig`, `getMessages`). |

---

## 2. Build Output

| Question | Answer |
|----------|--------|
| **What does `next build` generate?** | Standard Next.js **Node.js server output**: `.next/` with server bundles, client chunks, and static assets. No `output: 'export'`, so it is **not** a static HTML export. |
| **Compatible with `next start`?** | **Yes.** Script exists: `"start": "next start"`. Run `next build` then `next start` for production. |
| **Can it be exported with `next export`?** | **No.** Next.js 14 removes the `next export` CLI command. Static export is done via `output: 'export'` in `next.config.js`, which this project does **not** use. The app also relies on server features (middleware, ISR, server-side API calls), so a full static export would require significant changes. |
| **Standalone output enabled?** | **No.** `next.config.js` has no `output: 'standalone'`. Comment in config mentions it as optional for smaller deploy (run `node server.js` from `.next/standalone`). |

---

## 3. API Integration

| Item | Finding |
|------|--------|
| **API base URL** | Centralized in **`src/lib/api.ts`**. Single source: `process.env.NEXT_PUBLIC_API_BASE_URL`. No fallback; throws at runtime if unset. Helper: `getApiBaseUrl()`, internal `getBaseUrl()`, and `apiFetch(path, init)` for requests. |
| **Hardcoded API URLs** | **None** in `src/`. All requests go through `api.ts` (getServices, getNews, getProjects, getServiceBySlug, getNewsBySlug, getProjectBySlug, submitQuote, submitContact). |
| **Server-side API calls** | **Yes.** Used in server components and in `sitemap.ts`: `getServices()`, `getNews()`, `getProjects()`, `getServiceBySlug()`, `getNewsBySlug()`, `getProjectBySlug()`. All use `fetch` with `next: { revalidate: 60 }`. Sitemap calls `getServices()`, `getNews()`, `getProjects()` at build/request time. |
| **Environment variables** | **`NEXT_PUBLIC_API_BASE_URL`** is required (no default). If missing, any code path that hits `getBaseUrl()` (server or client) will throw. Documented in `.env.production.example` and `.env.local.example`. |

---

## 4. Images

| Item | Finding |
|------|--------|
| **next/image used?** | **Yes.** Used in: `[locale]/page.tsx`, `[locale]/news/page.tsx`, `[locale]/news/[slug]/page.tsx`, `[locale]/projects/page.tsx`, `[locale]/projects/[slug]/page.tsx`, `Header.tsx`, `Footer.tsx`. |
| **Remote image domain** | **Configured** in `next.config.js` under `images.remotePatterns`: `https://kabulcargo.com/**`, `https://www.kabulcargo.com/**`, `http://localhost:8000/media/**`, `http://127.0.0.1:8000/media/**`. Backend media (e.g. `featured_image`, `project.image`) can come from API as full URLs; localhost/127.0.0.1 are for local dev only. |
| **Image optimization server** | **Yes.** Next.js Image Optimization runs on the Node server (default with `next start`). No `unoptimized: true` in config. For cPanel Node.js App, the same Node process will serve image optimization; no extra service needed if the app is the only entrypoint. |

---

## 5. SEO & Metadata

| Item | Finding |
|------|--------|
| **Metadata** | **Yes.** Root `layout.tsx` exports `metadata` (title template, description, keywords, openGraph, twitter, robots). Per-page `generateMetadata` used on: `[locale]/page.tsx`, `[locale]/services/page.tsx`, `[locale]/news/[slug]/page.tsx`, `[locale]/projects/[slug]/page.tsx`, and service slug page. Uses `metadataBase: new URL(SITE_URL)` and `SITE_URL` from `@/lib/constants`. JSON-LD (Organization, LocalBusiness) in root layout. |
| **Sitemap** | **Yes.** `src/app/sitemap.ts` — dynamic `MetadataRoute.Sitemap`. Includes static paths per locale, services (static + API), news and projects from API. Uses `SITE_URL` and `routing.locales`. Served at `/sitemap.xml`. |
| **robots.txt** | **Yes.** `src/app/robots.ts` — allows all, disallows `/_next/` and `/api/`, sets `sitemap` and `host` from `SITE_URL`. Served at `/robots.txt`. |

---

## 6. Internationalization

| Item | Finding |
|------|--------|
| **Built-in Next.js i18n?** | **No.** Next.js built-in i18n is for Pages Router only. This app uses App Router. |
| **Implementation** | **next-intl** (custom): `next-intl` plugin in `next.config.js` (`createNextIntlPlugin("./src/i18n/request.ts")`), `src/i18n/routing.ts` (locales: `en`, `fa`, `ps`; default `en`; `localePrefix: "always"`), `src/i18n/request.ts` (loads messages from `messages/${locale}.json`), and `src/middleware.ts` (locale routing). |
| **Middleware dependency** | **Yes.** Middleware is required for locale detection and prefix handling (`next-intl/middleware`). Matcher excludes `api`, `_next`, `_vercel`, and paths with file extensions. |

---

## 7. Environment Variables

| Variable | Required | When | Notes |
|----------|----------|------|--------|
| **NEXT_PUBLIC_API_BASE_URL** | **Yes** | Build + runtime | Inlined at build time; also used at runtime (e.g. forms). Unset causes runtime throw. Example: `https://kabulcargo.com/api/v1`. |
| **NEXT_PUBLIC_SITE_URL** | **No** (has fallback) | Build + runtime | Used for metadata, sitemap, robots, links. Default in code: `"https://kabulcargo.com"`. Override for staging or different domain. |

- **Build-time:** Both are `NEXT_PUBLIC_*`, so they are embedded at **build time**. For production, set them when running `next build` (e.g. in cPanel build step or in `.env.production`).
- **Runtime:** Same values are available in the client bundle and to server code; no separate runtime-only env vars are required for the app to run.

---

## 8. Node Requirements

| Item | Finding |
|------|--------|
| **Minimum Node version** | Not set in `package.json` (`engines` absent). Next.js 14.2.x supports **Node 18.17.0+** (and 20.x). Recommend setting e.g. `"engines": { "node": ">=18.17.0" }` for cPanel. |
| **Native modules** | **None** in project source. No optional dependencies or native bindings detected. |
| **Build-time dependencies** | Standard: `next`, `typescript`, `eslint`, `eslint-config-next`, `autoprefixer`, `postcss`, `tailwindcss`. No special system libraries or global binaries required. |

---

## 9. Performance & Production Issues

| Check | Finding |
|-------|--------|
| **console.log in production** | **One guarded usage:** `QuoteForm.tsx` line ~226: `console.error("[QuoteForm] Submit error:", err.message)` inside `if (process.env.NODE_ENV === "development" && err instanceof Error)`. So **no** console in production. |
| **Dev-only code** | Only the above; no other `NODE_ENV === "development"` branches found in `src/`. |
| **Absolute localhost references in src** | **None.** No hardcoded `localhost` or `127.0.0.1` in `src/`. API base comes from env; `constants.ts` uses fallback `https://kabulcargo.com` for `SITE_URL`. |
| **localhost in config** | **next.config.js** `images.remotePatterns` includes `localhost:8000` and `127.0.0.1:8000` for `/media/**` for local dev. Safe for production (only allows backend media origin during dev). |
| **Deployment blockers** | (1) **NEXT_PUBLIC_API_BASE_URL** must be set in the environment used for `next build` and when running the app. (2) Backend API must be reachable from the Node server (same domain or CORS if cross-origin). (3) cPanel Node.js App must run `next start` (or standalone `node server.js` if you enable `output: 'standalone'` later). (4) No `engines` field — recommend adding Node version for cPanel. |

---

## 10. Deployment Recommendation

**Recommendation: Deploy as a Node.js App (not static export).**

| Reason | Explanation |
|--------|-------------|
| **Middleware** | Locale routing depends on `next-intl` middleware. Static export does not support middleware. |
| **ISR / server data** | Pages and sitemap use server-side `fetch` with `revalidate: 60`. Static export has no server, so no ISR or on-demand server fetches. |
| **next/image** | Image optimization runs on the Node server. Static export would require `images.unoptimized: true` and loss of optimization. |
| **Dynamic routes** | `[locale]`, `[slug]` and server `generateMetadata` / data fetching expect a server. Fully static would require pre-building every slug at build time and no runtime API. |
| **next-intl** | Server-side `getRequestConfig` and `getMessages()` require Node. |

**Conclusion:** Use cPanel **Node.js App**: set Node version (e.g. 18.x or 20.x), set `NEXT_PUBLIC_API_BASE_URL` (and optionally `NEXT_PUBLIC_SITE_URL`) in the app’s environment, run `npm ci && npm run build`, then start with `npm run start` (or `npx next start`). Point the app’s URL to the port chosen by cPanel. Do **not** use static export for this project without removing or replacing middleware, server-side data fetching, and image optimization.
