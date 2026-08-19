# Kabul Cargo Website (Frontend)

Corporate logistics website for Kabul Cargo—freight forwarding, courier, and delivery services in Afghanistan and worldwide.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **next-intl** (multilingual: English, Dari, Pashto)
- **Lucide React** (icons)

## Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### 1. Install Dependencies

```bash
cd KabulCargoWebsite
npm install
```

### 2. Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script   | Description                |
|----------|----------------------------|
| `npm run dev`    | Start dev server (port 3000) |
| `npm run build`  | Production build             |
| `npm run start`  | Start production server      |
| `npm run lint`   | Run ESLint                   |

## Folder Structure

```
src/
├── app/
│   ├── [locale]/         # Locale-prefixed routes
│   │   ├── page.tsx      # Home
│   │   ├── about/
│   │   ├── services/
│   │   ├── quote/
│   │   ├── contact/
│   │   ├── network/
│   │   ├── projects/
│   │   └── news/
│   ├── layout.tsx
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/           # Header, Footer
│   ├── home/             # NetworkSection
│   ├── quote/            # QuoteForm
│   ├── contact/          # ContactForm
│   ├── ui/               # Button, Input, Section, etc.
│   └── providers/        # DirProvider (RTL)
├── i18n/                 # Routing, messages, navigation
├── lib/                  # api.ts, constants, servicesConfig
├── messages/             # en.json, fa.json, ps.json
└── types/                # service, news, project
```

## Multilingual (i18n)

- **Locales:** `en` (English), `fa` (Dari), `ps` (Pashto)
- **RTL:** Automatic for `fa` and `ps`
- Messages: `messages/<locale>.json`

## Deployment

### Vercel (recommended)

1. Connect the repo to Vercel.
2. Set `NEXT_PUBLIC_API_BASE_URL` to your backend API URL.
3. Deploy.

### Other platforms

```bash
npm run build
npm run start
```

Ensure `NEXT_PUBLIC_API_BASE_URL` is set in the production environment.
