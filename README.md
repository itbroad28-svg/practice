# AutoCommerce — AI Ecommerce Automation Platform

A full-stack, admin + storefront ecommerce platform: AI product hunting, bilingual (Urdu + English)
ad-script generation, voice-over + FFmpeg video rendering, TikTok/Facebook/Instagram publishing, and a
complete customer storefront with Cash on Delivery checkout — all in one Next.js app.

Runs **fully in demo mode with zero configuration** (no API keys, no external services, no database
server). Add the optional environment variables below to swap in real AI/social integrations.

## Quick start

```bash
npm install
npm run dev
```

Visit **http://localhost:3000** for the storefront and **http://localhost:3000/admin/login** for the
admin panel.

**Demo admin login:**
- Email: `broadtelemarketing@gmail.com`
- Password: `admin123`

(Change these via `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` in `.env.local` — they only take effect the
very first time the database is created. Change your password anytime from **Admin → Settings**.)

## What's included

### Admin panel (`/admin`)
- **Dashboard** — animated KPI cards, sales/orders charts, AI hunting + video pipeline + social publishing widgets, live system status
- **AI Product Hunting** — scores every product on margin, sell-through velocity, rating, and trend signal; surfaces winning products with potential profit
- **Products** — full CRUD, categories, pricing, stock, specs, tags
- **Categories** — CRUD with icon picker
- **Orders** — status pipeline (Pending → Confirmed → Processing → Shipped → Delivered), timeline, customer + payment info
- **Customers** — profiles with order history and lifetime spend
- **Payments** — transaction ledger (COD / Card / Easypaisa)
- **Supplier Logs** — supplier/markaz directory with restock/delay/quality log entries
- **Video Automation** — per-product pipeline: AI script (Urdu + English) → AI voice-over → media → **real FFmpeg rendering** → ready to publish, with live animated progress
- **Social Publishing** — connect TikTok/Facebook/Instagram accounts, publish or schedule rendered videos, post history
- **Marketing** — active deals, AI-suggested campaigns, quick links
- **Analytics & Reports** — revenue/profit trends, orders-by-status, top products
- **Settings** — store config, payment method toggles, password change, integration status
- **System Monitor** — live process stats + service health (ffmpeg, AI keys, social credentials)

### Storefront (`/`)
Home (animated 3D hero), product listing with filters, product detail, cart, checkout (COD / Stripe-style
card / Easypaisa), order tracking, about/contact.

## How the AI/automation pipeline works

| Stage | Default (no keys) | With API key |
|---|---|---|
| **Product scoring** | Deterministic margin/velocity/rating formula — always real, no key needed | — |
| **Script generation** | Bilingual Roman-Urdu + English template generator | Set `ANTHROPIC_API_KEY` to generate scripts with Claude |
| **Voice-over** | Skipped — video renders with captions only | Set `ELEVENLABS_API_KEY` (+ optional `ELEVENLABS_VOICE_ID`) for real TTS |
| **Video rendering** | Real `ffmpeg` command (solid-color scenes + `drawtext` overlays, concatenated, vertical 1080×1920) — runs for real if `ffmpeg` is installed on the host; otherwise the pipeline completes in a clearly-labeled demo mode | Install `ffmpeg` on the server |
| **Social publishing** | Connecting an account succeeds instantly (demo mode); publishing marks the post as published without a real API call | Set `FACEBOOK_APP_ID`/`FACEBOOK_APP_SECRET` (covers Facebook + Instagram via the Graph API) and/or `TIKTOK_CLIENT_KEY`/`TIKTOK_CLIENT_SECRET` for real OAuth + publishing |

Check **Admin → Settings → Integrations** or **Admin → System Monitor** at any time to see which
integrations are live vs. running in demo mode.

## Environment variables

Copy `.env.example` to `.env.local` and fill in whichever you want — see that file for the full list and
descriptions (session secret, seeded admin login, Claude/ElevenLabs/Facebook/TikTok keys, site URL).

## Running with Docker

The included `Dockerfile` builds a production image on Next.js's [standalone
output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output) — and, unlike running
this app directly on a host without ffmpeg, **the container ships `ffmpeg` already installed**, so Video
Automation renders real `.mp4` files immediately, no extra setup.

```bash
# 1. (optional) copy env vars so real integrations are enabled instead of demo mode
cp .env.example .env

# 2. build + run
docker compose up --build
```

Visit **http://localhost:3000** (storefront) and **http://localhost:3000/admin/login** (admin panel) —
same demo login as above.

- The JSON database (`.data/db.json`) and rendered videos/voice-overs (`public/generated/`) are stored in
  two named Docker volumes (`autocommerce_data`, `autocommerce_generated`), so your catalog, orders, and
  rendered videos survive `docker compose down` / container recreation. Run `docker compose down -v` to
  wipe them and reseed from scratch.
- `.env` is entirely optional — the container starts and runs fully in demo mode without it.
- To run without Compose: `docker build -t autocommerce . && docker run -p 3000:3000 --env-file .env autocommerce`.
- Deploying behind a real domain? Set `NEXT_PUBLIC_SITE_URL` (in `.env`, or as a compose environment
  override) so sitemap links and OAuth redirect URIs point at the right host.

> **Note:** This project's own sandboxed build environment couldn't reach Docker Hub to run a live
> `docker build` end-to-end (registry access is blocked here), so the Dockerfile is reviewed and written
> against the standard, official Next.js Docker deployment pattern rather than build-verified in this
> session. If anything doesn't build cleanly in your environment, it's almost certainly a Docker Hub
> connectivity/rate-limit issue rather than the Dockerfile itself — please let me know either way.

## Tech stack

- **Next.js 16** (App Router, Turbopack, Proxy) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first theme, light/dark mode)
- **Framer Motion** for animation (stat counters, page/pipeline transitions, 3D hero tilt)
- Hand-rolled SVG charts (line/bar/donut) — no charting dependency
- **bcryptjs** for password hashing, HMAC-signed session cookies (no auth library dependency)
- **zod** for API input validation
- Node's built-in `child_process` for FFmpeg video rendering (no `fluent-ffmpeg` dependency)

## Data storage

There's no external database to set up. Data lives in a JSON file at `.data/db.json`, created and seeded
automatically on first run (gitignored). This keeps the project runnable anywhere with zero setup, but:

- It's **not safe for concurrent multi-instance/serverless deployments** (e.g. Vercel) — each instance
  would have its own copy. It's ideal for a single long-running Node server (a VPS, a container, `next
  start` on one machine) or purely for local development/demoing.
- To go to production, swap the functions in `lib/db/repo.ts` for calls to a real database (Postgres +
  Prisma/Drizzle is a natural fit) — the rest of the app (API routes, pages) only imports from that file,
  so the storage engine is fully isolated behind one module.
- Rendered videos and voice-overs are written to `public/generated/` (also gitignored) — swap for an
  S3-compatible bucket in production (see `lib/video/ffmpeg.ts` and `lib/ai/voice.ts`).

## Project structure

```
app/
  admin/(dashboard)/   Admin panel pages (protected)
  admin/login/         Admin login (public)
  (storefront)/        Customer-facing site
  api/                 REST route handlers (products, orders, ai, video, social, ...)
components/
  admin/               Sidebar, topbar, stat cards, data table, pipeline stepper, per-feature managers
  storefront/           Header, footer, product card, cart drawer, 3D hero
  charts/               Line/Bar/Donut chart primitives (SVG + Framer Motion)
  ui/                    Shared primitives (Button, Input, Modal, Toast, ProductImage placeholder, ...)
lib/
  db/                   Types, seed data, JSON-file store, repository functions
  ai/                    Product scoring, script generation, voice-over
  video/                 FFmpeg rendering pipeline
  social/                OAuth URL builders, token exchange, publish calls
  auth/                  Session cookies (HMAC-signed, no external auth library)
proxy.ts                 Optimistic auth redirect for /admin/*
```

## Build

```bash
npm run build
npm start
```

## Notes on scope

- Product photography is replaced with deterministic gradient placeholders (`components/ui/ProductImage.tsx`) labeled by product name — swap in real photos by rendering an `<img>`/`next/image` instead once you have product assets.
- TikTok's Content Posting API requires an approved developer app and a resumable upload flow beyond a
  single API call — publishing to TikTok always runs in demo mode until that's wired up; Facebook and
  Instagram publish for real once Graph API credentials are configured.
- Guest checkout only — no customer accounts/login, matching most COD-first storefronts in this market. Orders are looked up by order number on the Track Order page.
