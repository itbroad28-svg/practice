# Build context is nexora-ai-studio/ (the monorepo root) so this Dockerfile
# can pull in the sibling shared/ package used via relative imports.
FROM node:20-alpine AS base
WORKDIR /app

COPY shared ./shared
COPY frontend/package*.json ./frontend/
WORKDIR /app/frontend
RUN npm install

WORKDIR /app
COPY frontend ./frontend
WORKDIR /app/frontend
RUN npm run build

EXPOSE 3000
CMD ["npm", "run", "start"]
