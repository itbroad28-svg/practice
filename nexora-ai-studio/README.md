# Nexora AI Studio

An AI-powered SEO & website growth platform. This monorepo currently implements
**Phase 1 only** of a 9-phase product spec: Authentication, Database, Website
CRUD, and the Dashboard UI shell. Phases 2-9 (Google OAuth, crawling, SEO
audits, AI website builder, video generation, billing, etc.) are **not**
implemented — see [What's not implemented](#whats-not-implemented-phases-2-9)
below.

## Monorepo layout

```
nexora-ai-studio/
  frontend/   Next.js 14 (App Router) + TypeScript + Tailwind + shadcn/ui + TanStack Query
  backend/    Node.js + TypeScript + Express + JWT + Prisma (PostgreSQL)
  worker/     Empty skeleton (queues/, processors/, crawlers/, seo/, google/, reports/) — Phase 6+
  shared/     Types, constants, and Zod schemas shared by frontend & backend
  docker/     docker-compose.yml + nginx.conf for local/prod-like orchestration
```

## Phase 1 scope

- **Database** (`backend/prisma/schema.prisma`): full Prisma schema covering
  every model in the product spec (User, Session, Website, WebsiteSetting,
  GoogleConnection, Page, Crawl, SEOAudit, Keyword, AIProject, VideoProject,
  Subscription, etc.) so later phases don't require a destructive
  re-architecture. Only `User`, `Session`, `Website`, and `WebsiteSetting` are
  actually read/written by Phase 1 endpoints — the rest is scaffolding.
- **Auth**: register, login, logout, refresh, forgot/reset password, email
  verification, JWT access + refresh tokens (refresh stored hashed in
  `Session`), bcrypt password hashing, Zod validation, rate limiting on auth
  routes, `requireAuth` / `requireAdmin` middleware.
- **Website CRUD**: `GET/POST /api/websites`, `GET/PATCH/DELETE
  /api/websites/:id` — all authenticated, all ownership-checked (404, not
  403, on a website you don't own), paginated list endpoint.
- **Health**: `GET /health`, `GET /ready` (checks DB connectivity).
- **Frontend**: `/login`, `/register`, `/forgot-password`, `/reset-password`,
  `/dashboard` (protected), `/dashboard/websites` (search/filter/add/edit/
  delete). Dark SaaS shell with a NEXORA sidebar (Main / Management / System
  sections) — most links outside Dashboard and My Websites are marked "Soon"
  placeholders for later phases.

## Getting started

### 1. Environment variables

```bash
cp nexora-ai-studio/.env.example nexora-ai-studio/backend/.env
cp nexora-ai-studio/frontend/.env.example nexora-ai-studio/frontend/.env.local
```

Fill in real values for `JWT_SECRET`, `JWT_REFRESH_SECRET`, and
`DATABASE_URL` in `backend/.env` at minimum. The Google/OpenAI/Gemini/
Anthropic keys are unused in Phase 1 — leave them as placeholders.

### 2. Database

You need a running PostgreSQL instance (see `docker/docker-compose.yml`, or
point `DATABASE_URL` at any Postgres you have).

```bash
cd nexora-ai-studio/backend
npm install
npx prisma generate
npx prisma migrate dev --name init
```

### 3. Run the backend

```bash
cd nexora-ai-studio/backend
npm run dev        # starts on http://localhost:4000
```

### 4. Run the frontend

```bash
cd nexora-ai-studio/frontend
npm install
npm run dev         # starts on http://localhost:3000
```

### 5. Or run everything with Docker

```bash
cp nexora-ai-studio/.env.example nexora-ai-studio/.env   # fill in real secrets
cd nexora-ai-studio/docker
docker compose up --build
```

This brings up Postgres, Redis, the backend, the frontend, an idle `worker`
stub container, and an nginx reverse proxy on port 80.

## The mock email adapter

Phase 1 does not integrate a real transactional email provider. Verification
and password-reset emails are sent through
`backend/src/utils/mailer.ts`, which is clearly commented as a **mock
adapter** — it logs the email (with the verify/reset link) to the backend
console instead of sending it. Swap `sendMail`'s implementation for a real
provider (Resend, SES, Postmark, etc.) when ready; nothing else in the
codebase needs to change.

## What's NOT implemented (Phases 2-9)

- **Phase 2 — Google integration**: OAuth connect flow, Search Console /
  Analytics property linking. `GoogleConnection`, `SearchConsoleProperty`,
  and `AnalyticsProperty` tables exist but nothing writes to them yet.
- **Phase 3 — Crawling**: the `worker/` package is an empty directory
  skeleton (`queues/`, `processors/`, `crawlers/`, `seo/`, `google/`,
  `reports/`, each with a `.gitkeep`). No BullMQ queues, no crawler logic.
  `Page`, `Crawl`, `CrawlResult`, `Sitemap`, `InternalLink` tables exist but
  are unused.
- **Phase 4 — SEO audits & keyword tracking**: `SEOAudit`, `SEOIssue`,
  `Keyword`, `KeywordRanking`, `SEOOpportunity`, Search Console / Analytics
  daily rollup tables exist but no audit logic runs against them.
- **Phase 5 — AI website builder**: `AIProject`, `AIMessage`, `AIUsage`
  tables exist; no OpenAI/Gemini/Anthropic calls are made anywhere in this
  codebase (the frontend never calls AI providers directly — that's a
  Phase 1 hard requirement that remains true even once Phase 5 lands, since
  provider calls will live in the backend/worker, never the browser).
- **Phase 6 — Video generation**: `VideoProject`, `VideoScene`,
  `GeneratedFile` tables exist; no rendering pipeline.
- **Phase 7 — Reporting & notifications**: `Report`, `Notification` tables
  exist; no report generation or notification delivery.
- **Phase 8 — Billing**: `Subscription`, `Payment`, `UsageLimit` tables
  exist; no Stripe (or other) integration, no plan enforcement.
- **Phase 9 — polish/scale work** (whatever the full spec defines beyond the
  above) is entirely out of scope here.
- Sidebar links for all of the above render as disabled "Soon" items in the
  dashboard shell rather than 404s, per the Phase 1 instructions.

## Notable Phase 1 simplifications

- The `Session` model stores one row per issued refresh token (rotated on
  every `/api/auth/refresh` call: the old session is revoked and a new one
  is issued) rather than a more elaborate device/session-management UI —
  that UI is out of scope for Phase 1.
- Rate limiting uses in-memory `express-rate-limit` (fine for a single
  backend instance); a multi-instance deployment would want a Redis-backed
  limiter, which is easy to add once the worker/Redis usage grows in later
  phases.
- The access token is kept in memory only in the frontend (a module-level
  variable in `lib/api-client.ts` backed by a Zustand-held `user` object)
  and re-derived on page load via a silent call to `/api/auth/me`, which
  itself relies on the httpOnly refresh cookie — there is no localStorage
  usage for tokens.
