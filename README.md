# Mediplex Health Care Centre — Website

A cinematic, 3D-style Next.js website for Mediplex Health Care Centre, a physiotherapy &
rehabilitation clinic in Rawalpindi, Pakistan.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 (CSS-first theme, design tokens in `app/globals.css`)
- Framer Motion (header/menu transitions) + a custom `requestAnimationFrame` scroll engine for the
  homepage cinematic hero (`components/CinematicHero.tsx`)
- Sanity.io for the blog (via `next-sanity` / `@sanity/client`) — the site works with **zero Sanity
  setup** (the blog shows a graceful empty state until you connect a project)
- Resend for appointment email notifications (optional — the API route logs to the console if no key
  is set)

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit http://localhost:3000.

The site runs and is fully navigable with **no environment variables set**. The blog will show an
empty state, and appointment submissions will succeed but only log to the server console instead of
emailing, until you configure the variables below.

## Environment variables (`.env.local`)

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | For blog | Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | For blog | Defaults to `production` |
| `SANITY_API_TOKEN` | Optional | Only needed for authenticated/preview reads |
| `SANITY_REVALIDATE_SECRET` | Optional | Shared secret for the `/api/revalidate` webhook |
| `RESEND_API_KEY` | For appointment emails | From resend.com |
| `CLINIC_NOTIFY_EMAIL` | Optional | Defaults to `dr.arbazkhantastic@gmail.com` |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Used for metadata, sitemap, JSON-LD |

## Setting up the Sanity blog (optional)

The Sanity Studio lives in its own mini-workspace at `sanity/` so it never bloats the main site
bundle.

```bash
cd sanity
npm install
npx sanity login
npx sanity init   # or manually set SANITY_STUDIO_PROJECT_ID / SANITY_STUDIO_DATASET
npm run dev       # opens the Studio at localhost:3333
```

Once you have a project ID, put it in the main app's `.env.local` as
`NEXT_PUBLIC_SANITY_PROJECT_ID` and posts will appear on `/blog` automatically (ISR revalidates every
60 seconds; wire the `/api/revalidate` route as a Sanity webhook for instant updates).

## Replacing placeholder imagery

No real photos were supplied with this build, so every image slot uses a branded
navy/green gradient placeholder (`components/PlaceholderImage.tsx`) labeled with the intended photo
subject (e.g. "physiotherapist treating sprain patient"). Drop real photos into `public/` and swap
the `PlaceholderImage` usages for `next/image` once photography is available — the suggested search
term for each service image is listed in `lib/services.ts`.

The logo at `public/brand/logo.svg` is a redrawn approximation of the supplied Mediplex logo. Replace
it with the client's original artwork (both `/public/brand/logo.svg` and `/app/icon.svg`) when
available.

## Project structure

```
app/            Routes (App Router): home, services, about, blog, contact, API routes
components/     Shared UI + the cinematic hero engine
lib/            Design/data: services list, site config, Sanity client, motion helpers
sanity/         Standalone Sanity Studio workspace (schemas + config)
```

## Build

```bash
npm run build
npm start
```

## Notes on scope

- Blog pagination: not implemented (all posts render on `/blog`); trivial to add a "Load more"
  client wrapper once the dataset grows past ~9 posts.
- Hero background "video" is a placeholder graphic — swap in a real muted looping clip in
  `components/CinematicHero.tsx` (Scene 1) when footage is available.
