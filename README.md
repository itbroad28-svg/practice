# DocFit — Physiotherapy & Regenerative Rehabilitation

A cinematic, fully-animated Next.js website for DocFit, a physiotherapy and regenerative
rehabilitation clinic in F-8 Markaz, Islamabad, Pakistan.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 (CSS-first theme, design tokens in `app/globals.css`)
- Framer Motion for entrance choreography, staggered reveals, and the conditions/testimonials
  carousels
- A single global `requestAnimationFrame` "motion system" (`components/MotionSystem.tsx`) that
  writes pointer + scroll state onto `<html>` as CSS custom properties, so most 3D tilt / spotlight
  / parallax effects across the site are pure CSS (`.cursor-tilt`, `.cursor-spotlight`, `.magnetic`,
  `.parallax-*`, `.glass-panel` in `app/globals.css`) — no per-component JS needed
- Dedicated scroll-scrubbed engines (same pattern as the original cinematic hero) for the heavier
  centerpiece sections: the canvas hero, the services stacked deck, and the treatments chapter
  gallery
- Sanity.io for **Services** and the **Blog** (via `next-sanity` / `@sanity/client`) — the site
  works with **zero Sanity setup**: services fall back to `lib/services.ts` and the blog falls back
  to four seeded articles in `lib/blog-seed.ts` until a Sanity project is connected
- Resend for appointment email notifications (optional — the API route logs to the console if no
  key is set)

> **Note on scope:** the design brief mentioned GSAP/ScrollTrigger, Lenis, and Three.js. Every
> effect specified (pinned stacks, scroll-scrubbed chapters, 3D tilt/flip/parallax) is implemented
> with Framer Motion + a lightweight custom rAF/canvas engine instead, consistent with the
> lightweight architecture already used by the hero. This avoids three extra dependencies (and the
> risk of a smooth-scroll library like Lenis fighting the hero's native-scroll-position math) while
> covering the same visual ground.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit http://localhost:3000.

The site runs and is fully navigable with **no environment variables set**.

## Environment variables (`.env.local`)

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | For live Services/Blog | Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | For live Services/Blog | Defaults to `production` |
| `SANITY_API_TOKEN` | Optional | Only needed for authenticated/preview reads |
| `SANITY_REVALIDATE_SECRET` | Optional | Shared secret for the `/api/revalidate` webhook |
| `RESEND_API_KEY` | For appointment emails | From resend.com |
| `CLINIC_NOTIFY_EMAIL` | For appointment emails | Where booking requests are sent |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Used for metadata, sitemap, JSON-LD |

## Setting up Sanity (optional)

The Sanity Studio lives in its own mini-workspace at `sanity/` so it never bloats the main site
bundle. It ships with four schemas: `service`, `post`, `author`, `category`.

```bash
cd sanity
npm install
npx sanity login
npx sanity init   # or manually set SANITY_STUDIO_PROJECT_ID / SANITY_STUDIO_DATASET
npm run dev       # opens the Studio at localhost:3333
```

Once you have a project ID, put it in the main app's `.env.local` as
`NEXT_PUBLIC_SANITY_PROJECT_ID`. Publish `service` documents to replace the six seeded services on
`/` and `/services`; publish `post` documents to replace the four seeded articles on `/blog` (ISR
revalidates every 60 seconds; wire the `/api/revalidate` route as a Sanity webhook for instant
updates).

## Real assets used

- `public/docfit-hero/` — the 300-frame scroll-driven canvas hero sequence (supplied)
- `public/images/logo.jpg` — the DocFit logo (supplied)
- `public/images/team/qamar-ul-zaman.png` — Dr. Qamar uz Zaman, founder & lead clinician (supplied)
- `public/images/treatments/*.jpg` — the 20-treatment editorial gallery visuals (supplied)

No stock photography or invented brand imagery was used anywhere on the site. The one exception is
the footer's looping background scene, which is a generative pine/clay illustration (CSS + SVG)
rather than an invented photo, since no clinic footage was supplied.

## Project structure

```
app/                Routes (App Router): home, services, treatments, conditions, about, blog, contact, API routes
components/         Shared UI, the motion system, and the canvas hero
components/home/    The ten homepage 3D sections
lib/                Data: services, treatments, conditions, pain map, FAQ, testimonials, site config
sanity/             Standalone Sanity Studio workspace (schemas + config)
```

## Build

```bash
npm run build
npm start
```
