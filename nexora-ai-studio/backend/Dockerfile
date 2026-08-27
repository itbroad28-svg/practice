# Build context is nexora-ai-studio/ (the monorepo root) so this Dockerfile
# can pull in the sibling shared/ package used via relative imports.
FROM node:20-alpine AS base
WORKDIR /app

COPY shared ./shared
COPY backend/package*.json ./backend/
WORKDIR /app/backend
RUN npm install

WORKDIR /app
COPY backend ./backend
WORKDIR /app/backend
RUN npx prisma generate
RUN npm run build

EXPOSE 4000
CMD ["node", "dist/backend/src/server.js"]
