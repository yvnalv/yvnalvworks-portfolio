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
  -f docker-compose.yml -f docker-compose.prod.yml up -d app nginx
# add --build only when deps or Dockerfile changed
```

Post-deploy checks are in the README's "Post-Deploy Checklist".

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
