# cPanel Node.js App — Validation Report

**Project:** Kabul Cargo (Next.js 14 frontend)  
**Domain:** kabulcargo.com  
**Date:** Production deployment preparation  

---

## 1. cPanel Node.js support

### Typical cPanel Node.js features (shared hosting)

| Feature | Typical support | Notes |
|--------|------------------|--------|
| **Node.js App Manager** | Yes (Select cPanel / host) | Create Application, set Node version, Application root, Application URL |
| **Passenger for Node** | Common on Ruby/Node hosts | Runs `node` or `npm start`; some hosts use Passenger for Node instead of a generic “Node app” |
| **Reverse proxy** | Yes | cPanel proxies the Node app (e.g. via Apache/Nginx) to the Application URL |
| **Node version** | Often 16.x, 18.x, 20.x | Depends on host; 18 LTS or 20 LTS recommended |

### Next.js 14 compatibility

- **Next.js 14.2.x** supports **Node.js 18.17+** and **20.x**.
- **Recommended:** Node **18.x LTS** or **20.x**.
- If the host only offers **Node 16**, consider:
  - Asking the host for Node 18/20, or
  - Using **static export** (see fallback below).

---

## 2. Supported modes (summary)

| Mode | Description | Use case |
|------|-------------|----------|
| **Node.js App (cPanel)** | Create “Node.js App”, set document root, run `npm start` (e.g. `next start`) | **Primary** — SSR, API routes, dynamic routes |
| **Passenger for Node** | Same idea: app runs under Passenger; start command = `npm start` | Same as above if host uses Passenger |
| **Reverse proxy** | Apache/Nginx proxies `kabulcargo.com` to `localhost:PORT` where Next runs | Same as above; cPanel usually configures this when you create the Node app |

---

## 3. Version and limitations

- **Node version:** Confirm in cPanel **Setup Node.js App** or **Select Node.js version**.
  - **Required:** 18.17+ or 20.x for Next.js 14.
- **Limitations (typical on shared hosting):**
  - **Memory:** Shared limits (e.g. 256–512 MB); avoid heavy server-side work.
  - **Port:** Assigned by cPanel; you do not set it manually.
  - **Process manager:** Usually one process; no PM2 unless the host allows it.
  - **Build:** Often run locally or in a build step; then upload `.next` and `node_modules` (or use “Run NPM Install” / “Run Build” in cPanel if available).

---

## 4. Fallback: static export

If **Node.js is not available** or only **Node 16** is offered:

1. In `next.config.js` set:
   ```js
   output: 'export',
   ```
2. Run `npm run build`; Next.js will produce a static site in `out/`.
3. Upload `out/` to the document root (e.g. `public_html`) and serve as static files.

**Trade-offs:**

- **Works:** All pre-rendered and static routes; no Node runtime needed.
- **Limitations:** No SSR for dynamic data at request time; no API routes; no `next/image` optimization (use regular `<img>` or external image service). Dynamic routes like `news/[slug]`, `projects/[slug]` must be pre-rendered at build time (e.g. via `generateStaticParams` and build-time API or data).

---

## 5. Validation checklist (before go-live)

- [ ] cPanel has **Setup Node.js App** or **Node.js App Manager** (or equivalent).
- [ ] Node version is **18.17+** or **20.x**.
- [ ] Application root points to the **Next.js app directory** (where `package.json` and `.next` live).
- [ ] Start command is **`npm start`** (or `node server.js` if using custom server; this project uses `next start`).
- [ ] Application URL is **https://kabulcargo.com** (or the chosen domain).
- [ ] Environment variables are set in cPanel for the Node app:  
  `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_BASE_URL`.
- [ ] Frontend can reach backend API (same domain or CORS; see deployment doc).

---

## 6. Conclusion

| Item | Status |
|------|--------|
| Node.js supported mode | **Node.js App / Passenger for Node** (with reverse proxy) |
| Version supported | **Node 18.17+ or 20.x** (confirm in cPanel) |
| Next.js 14 compatibility | **Compatible** with Node 18/20 |
| Limitations | Memory/process limits; build often done locally or via cPanel build step |
| Fallback | **Static export** if Node is unavailable or only Node 16 |

**Recommendation:** Confirm Node 18 or 20 in cPanel, then deploy using **Node.js App** (or Passenger) with `npm start`. If Node is not available, use static export and the steps in the main deployment document.
