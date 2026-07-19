# Deployment

Authoritative deployment reference. The step-by-step droplet bootstrap
(Docker install, firewall, Let's Encrypt issuance, DNS cutover, renewal cron)
lives in the root [README.md](../README.md) and remains valid; this doc captures
the shape and the CMS-related changes.

## Stack

- **Host:** DigitalOcean droplet (Ubuntu), Docker + Compose.
- **Services:** `app` (Next+Payload), `nginx` (TLS/proxy), `certbot`
  (cert renewal), and — added in M0 — `postgres`.
- **TLS:** Let's Encrypt via certbot webroot; auto-renew cron
  (`scripts/renew-letsencrypt.sh`, daily 03:15).
- **Config precedence:** `docker-compose.yml` + `docker-compose.prod.yml`,
  `.env.prod` (gitignored). nginx conf selected via `NGINX_CONF`
  (`prod-http.conf` for bootstrap, `prod-https.conf` after cert issuance).

## Current routine deploy

```bash
git pull origin main
docker compose --env-file .env.prod \
  -f docker-compose.yml -f docker-compose.prod.yml up -d app postgres nginx
# add --build only when deps or the Dockerfile changed
```

Always pass the explicit `-f docker-compose.yml -f docker-compose.prod.yml`
flags in production. Bare `docker compose up` would also load
`docker-compose.override.yml` (dev only), which publishes Postgres and port 8080
to the host — Docker port publishing bypasses `ufw`.

Post-deploy checks are in the README's "Post-Deploy Checklist".

## First deploy of the CMS stack (runbook)

The droplet currently serves the old **static** image. This is the one-time
cutover to the CMS stack. The base droplet setup (Docker, firewall, DNS, TLS
issuance) in the root [README.md](../README.md) still applies — this adds the
CMS-specific steps.

1. **Merge to `main`.** The droplet deploys from `main`; the CMS work is on the
   `docs/cms-migration-plan` branch. Merge it (PR or fast-forward) first.

2. **Secrets in `.env.prod`** (never committed). In addition to the existing
   `LETSENCRYPT_EMAIL` / domains / `NGINX_CONF`:
   ```
   POSTGRES_USER=yvnalvworks
   POSTGRES_PASSWORD=<openssl rand -hex 24>
   POSTGRES_DB=yvnalvworks
   PAYLOAD_SECRET=<openssl rand -hex 32>
   SITE_URL=https://www.yvnalvworks.com
   ```
   `SITE_URL` feeds `NEXT_PUBLIC_SERVER_URL` in the container (Open Graph,
   sitemap, robots host).

3. **Build & start** (Postgres is included; not published to the host):
   ```bash
   git pull origin main
   docker compose --env-file .env.prod \
     -f docker-compose.yml -f docker-compose.prod.yml up -d --build app postgres nginx
   ```
   (Name the services explicitly so the one-off `certbot` container isn't started
   as a long-running service; issue certs with `run --rm certbot …` per the README.)
   The `app` entrypoint runs `payload migrate` automatically before serving, so
   the schema is created on the fresh DB. A fresh `media` volume is created
   node-owned (writable by the non-root container).

4. **Create the admin user:** open `https://<domain>/admin` → "Create first
   user". (The DB starts empty — there is no user yet.)

5. **Seed the content** (imports the 8 projects, 3 articles, 9 services, site
   settings, and uploads media from `public/images`):
   ```bash
   docker compose --env-file .env.prod \
     -f docker-compose.yml -f docker-compose.prod.yml exec app \
     node_modules/.bin/payload run src/seed/index.ts
   ```
   Idempotent (skips anything already present). Then edit anything in `/admin`.

6. **Schedule the DB backup cron** (see [DATABASE.md](DATABASE.md)):
   ```cron
   30 3 * * * cd /root/app && ENV_FILE=.env.prod ./scripts/backup-postgres.sh >> /var/log/pg-backup.log 2>&1
   ```

7. **Verify:**
   ```bash
   BASE_URL=https://www.yvnalvworks.com npm run smoke
   ```
   Then in a browser: `/admin` loads and the editor works, `/sitemap.xml` and
   `/robots.txt` resolve, and scan headers at securityheaders.com.

**Rollback:** the previous static image/commit still works — redeploy the prior
`main` commit. The CMS DB is independent, so a rollback of the app doesn't lose
content.

## Changes introduced by the CMS (M0+)

1. **Postgres service** added to Compose (dev + prod), with a data volume; not
   published to host. New secrets: `POSTGRES_*`, `DATABASE_URI`, `PAYLOAD_SECRET`
   in `.env.prod` and `.env.prod.example`.
2. **Migrations run before serving — automatically.** The `app` image's
   `docker-entrypoint.sh` runs `payload migrate` before `next start`, so pending
   migrations apply on every container start (idempotent). No manual step needed.
   - To create a new migration after changing collections:
     `npm run payload -- migrate:create <name>` (works on the host now that the
     project is `"type": "module"`), then commit `src/migrations/*`.
   - The runner image includes `src/` + `tsconfig.json` so the CLI can load the
     config at startup.
3. **Media volume** for CMS uploads (or `/public/media`), backed up alongside DB.
4. **Backups** — daily `pg_dump` cron (see [DATABASE.md](DATABASE.md)).

## Hardening (M4 — done)

- **Non-root:** the app container runs as `USER node` (uid 1000). A fresh `media`
  volume inherits node ownership from the image; an existing root-owned volume
  needs `docker run --rm -v <proj>_media:/m alpine chown -R 1000:1000 /m` once.
- **Security headers** in nginx — see [SECURITY.md](SECURITY.md).
- **Image optimization** re-enabled (serves avif/webp; `sharp` is installed).
- **Backups:** `scripts/backup-postgres.sh` + cron — see [DATABASE.md](DATABASE.md).
- **Smoke test:** `BASE_URL=https://www.yvnalvworks.com npm run smoke` after deploy.
- Deferred: Next `output: 'standalone'` (omits the Payload migrate CLI); container
  `healthcheck`; pinned base-image digests.

## Post-deploy checks (M4)

After the droplet is up with TLS:

```bash
BASE_URL=https://www.yvnalvworks.com npm run smoke   # routes + headers
```

Then confirm in a browser: `/admin` loads and the editor works (curl can't catch
client-side errors — see [TESTING.md](TESTING.md)), and scan the headers
(e.g. securityheaders.com) once HTTPS is live.

## Rollback

- DNS: point A records back to previous target if a cutover breaks (README notes).
- App: redeploy previous git commit; run down-migrations only if safe.
- DB: restore from latest `pg_dump` (test the procedure before relying on it).

## CI/CD (future)

Currently manual (`git pull` + `compose up`). Consider a GitHub Actions workflow
to build, run lint/tests, and deploy on push to `main`.
