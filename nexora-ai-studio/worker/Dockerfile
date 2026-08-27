# Phase 1 stub — the worker has no processors implemented yet. This
# container is defined purely so the docker-compose layout matches the
# spec's final architecture; it just idles.
FROM node:20-alpine
WORKDIR /app
COPY worker ./worker
CMD ["node", "-e", "console.log('[nexora-worker] Phase 1 stub — no queues/processors implemented yet. Idling.'); setInterval(() => {}, 1 << 30);"]
