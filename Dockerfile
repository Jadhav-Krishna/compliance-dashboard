# syntax=docker/dockerfile:1.7

# ---- Base builder image ----
FROM node:20-alpine AS base
ENV PNPM_HOME=/root/.local/share/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN corepack enable && apk add --no-cache libc6-compat
WORKDIR /app

# ---- Dependencies stage ----
FROM base AS deps
COPY pnpm-lock.yaml package.json ./
# Pre-fetch dependencies to leverage cache and ensure lockfile integrity
RUN pnpm fetch
# Install dependencies to node_modules (needed for build)
RUN pnpm install --frozen-lockfile

# ---- Build stage ----
FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
RUN pnpm build

# ---- Production runtime stage ----
FROM node:20-alpine AS runner
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
WORKDIR /app

# Copy standalone server, static assets, and public
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/public ./public
COPY --from=build /app/.next/static ./.next/static

# Run as non-root for security
RUN addgroup -S nextjs && adduser -S nextjs -G nextjs
USER nextjs

EXPOSE 3000

# The standalone output includes server.js as the entrypoint
CMD ["node", "server.js"]
