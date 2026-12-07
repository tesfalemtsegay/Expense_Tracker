# syntax=docker/dockerfile:1
# Render: set Root Directory to "backend" (this folder is the build context).
# Neon: set DATABASE_URL at runtime (include sslmode=require).
# Netlify: set FRONTEND_URL to your Netlify site URL (comma-separated for previews).

# ---- Stage 1: builder ----
FROM node:20-bookworm-slim AS builder

WORKDIR /app

RUN apt-get update -y \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
COPY prisma ./prisma/
RUN npm ci

RUN npx prisma generate

COPY nest-cli.json tsconfig.json tsconfig.build.json ./
COPY src ./src/

RUN npm run build \
  && npm prune --omit=dev

# ---- Stage 2: production ----
FROM node:20-bookworm-slim AS production

WORKDIR /app

ENV NODE_ENV=production

RUN apt-get update -y \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/* \
  && groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs nestjs

COPY --from=builder --chown=nestjs:nodejs /app/package.json /app/package-lock.json ./
COPY --from=builder --chown=nestjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nestjs:nodejs /app/prisma ./prisma
COPY --from=builder --chown=nestjs:nodejs /app/dist ./dist

USER nestjs

# Render injects PORT; Nest binds 0.0.0.0 in src/main.ts
EXPOSE 3000

# Migrate against Neon, then start the API
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]
