# ---- deps ---------------------------------------------------------------
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ---- builder --------------------------------------------------------------
FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ---- runner ---------------------------------------------------------------
# Alpine's community repo (enabled by default in this base image) ships ffmpeg,
# so real video rendering (lib/video/ffmpeg.ts) works out of the box in the
# container — no separate ffmpeg installation step needed on the host.
FROM node:22-alpine AS runner
WORKDIR /app

RUN apk add --no-cache ffmpeg

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

# Next.js "standalone" output only includes the app + the node_modules it
# actually needs (traced at build time) — public/ and .next/static are copied
# in separately per Next.js's documented Docker deployment steps.
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Writable app data: the JSON "database" (.data/db.json, seeded on first
# request) and rendered videos/voice-overs (public/generated) — mount these
# as volumes (see docker-compose.yml) so they persist across container
# recreations.
RUN mkdir -p /app/.data /app/public/generated \
  && chown -R nextjs:nodejs /app/.data /app/public/generated

USER nextjs
EXPOSE 3000

CMD ["node", "server.js"]
