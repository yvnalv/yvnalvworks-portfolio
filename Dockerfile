FROM node:20-alpine AS base

FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Dummy values so the Payload config can be imported during `next build`.
# No DB connection happens at build time; real values are injected at runtime.
ENV PAYLOAD_SECRET=build-time-placeholder
ENV DATABASE_URI=postgres://build:build@localhost:5432/build
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

# Copy everything owned by the built-in non-root `node` user (uid 1000), so the
# app runs unprivileged and can still write .next/cache and public/media.
COPY --from=builder --chown=node:node /app/.next ./.next
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/package.json ./package.json
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/next.config.ts ./next.config.ts
COPY --from=builder --chown=node:node /app/tsconfig.json ./tsconfig.json
# Source needed by the Payload CLI (`payload migrate`) at startup:
# the config, collections, and generated migrations.
COPY --from=builder --chown=node:node /app/src ./src
COPY --from=builder --chown=node:node /app/docker-entrypoint.sh ./docker-entrypoint.sh
# Media upload dir must exist and be node-owned before the volume mounts, so a
# fresh named volume inherits node ownership and uploads are writable.
RUN chmod +x ./docker-entrypoint.sh \
    && mkdir -p ./public/media \
    && chown -R node:node ./public/media

USER node
EXPOSE 3000
# Runs pending migrations, then starts Next.
CMD ["./docker-entrypoint.sh"]
