# Picture Shorts Studio

A premium, dark, professional SaaS dashboard for turning still images into short-form vertical
videos. **Frontend only** — every action (upload, render, publish, OAuth) is simulated with mock
data and mock services so the UI is fully explorable without any backend.

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React icons

No state-management library, chart library, or UI kit — everything is hand-built and lives in
`src/components`.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`. The app opens on `/dashboard`.

```bash
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build
npm run lint      # eslint
```

## Project structure

```
src/
  components/
    ui/           Reusable primitives: Button, Modal, Dropdown, Toggle, Slider, Tabs,
                   Badge, ProgressBar, EmptyState/LoadingState/ErrorState, ConfirmDialog, Thumb…
    layout/        Sidebar, Navbar
    dashboard/     StatCard, BarChart, LineChart
    create/        ImageSlots, MotionPanel, VideoPreview, SoundPanel, GenerationModal, PickerModal
  layouts/         AppLayout (sidebar + navbar + <Outlet />)
  pages/           One file per route (Dashboard, CreateVideo, ImageLibrary, VideoProjects,
                   SoundLibrary, Channels, Scheduler, Analytics, Settings)
  context/         ToastContext (notifications), AppStateContext (sidebar/drawer state)
  services/        Mock async service layer — imageService, videoService, youtubeService,
                   soundService. Swap the internals for real API calls later.
  data/            Deterministic mock datasets (images, videos, sounds, channels, schedules,
                   analytics)
  types/           Shared TypeScript interfaces
  utils/           Placeholder gradients, date/duration formatting helpers
```

## Routes

| Path | Page |
| --- | --- |
| `/dashboard` | Overview stats, activity chart, recent video jobs, quick actions |
| `/create` | Image selection, motion & transitions, live preview, sound, generation flow |
| `/images` | Image library grid — filters, search, bulk actions, "load more" pagination |
| `/videos` | Video projects table with status tabs (Draft/Rendering/Ready/Scheduled/Published/Failed) |
| `/sounds` | Sound library — waveform cards, upload, favorites |
| `/channels` | Connected YouTube channels + mock "Connect" OAuth modal |
| `/scheduler` | Day/Week/Month calendar with a "Schedule Video" modal |
| `/analytics` | Views/Watch Time/Subscribers charts with range + channel filters |
| `/settings` | General, Video Defaults, Motion Defaults, YouTube, Storage, Account tabs |

## Design notes

- Dark theme by default (`html.dark`), custom `base`/`brand`/`accent` color scales in
  `tailwind.config.js`.
- Image and video "thumbnails" are CSS gradient placeholders (`utils/placeholder.ts` +
  `components/ui/Thumb.tsx`) so the app never depends on external image hosting or network
  access — swap `Thumb` for a real `<img>`/`next/image`-style component once real media exists.
- Every data-bearing page renders a loading skeleton, an empty state, and (where relevant) can
  be wired to an error state — see `components/ui/States.tsx`.
- The image library caps rendering to the current page (30 items) with a "Load More" button
  instead of mounting all 10,000 mock images at once.

## Where to plug in real backend/APIs later

Everything under `src/services/*.ts` is the integration boundary. Each function currently
resolves mock data after a simulated delay — replace the body with a real network call and the
rest of the app (pages/components) does not need to change, since they only depend on the
exported function signatures.

- `services/imageService.ts` → real image upload/list/delete endpoints (e.g. S3 + a Postgres
  table), and a bulk-import job for stock sources.
- `services/videoService.ts` → `generate()` should call your real rendering pipeline (FFmpeg,
  a render queue, etc.) and expose real progress via polling or a websocket instead of the
  simulated step/percent callback.
- `services/youtubeService.ts` → real YouTube Data API v3 OAuth 2.0 flow. This **must** happen
  server-side; the frontend should only redirect to your backend's `/auth/youtube/start` route
  and receive a session/token reference back — never handle client secrets in the browser.
- `services/soundService.ts` → real audio upload/storage + a licensed sound-library provider
  integration.
- `data/mock*.ts` files are only used to seed the services above — once real endpoints exist,
  delete these and let the services fetch from your API instead.

## What's intentionally out of scope

Per the project brief, this repository contains **no backend, no real YouTube OAuth, no FFmpeg,
no Gemini/AI integration, and no database**. All of it is mocked so the frontend can be built,
reviewed, and demoed independently before backend work begins.
