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
2. **Migrations run before serving** — deploy must `payload migrate` (or
   equivalent) before the app accepts traffic. Wire into the app start or a
   one-off compose step. Note: the Payload CLI fails on **Node 24**
   (`ERR_REQUIRE_ASYNC_MODULE`); the prod image uses **Node 20** where it works.
   In dev the running server auto-syncs the schema, so the CLI is not required
   to boot locally.
3. **Media volume** for CMS uploads (or `/public/media`), backed up alongside DB.
4. **Backups** — daily `pg_dump` cron (see [DATABASE.md](DATABASE.md)).

## Hardening (M4)

- `Dockerfile`: switch to Next `output: 'standalone'` (smaller image, faster
  build on small droplet); run as non-root `USER node`.
- Add security headers in nginx (see [SECURITY.md](SECURITY.md)).
- Re-enable Next image optimization (remove `images.unoptimized`).
- Add a container `healthcheck` in Compose.

## Rollback

- DNS: point A records back to previous target if a cutover breaks (README notes).
- App: redeploy previous git commit; run down-migrations only if safe.
- DB: restore from latest `pg_dump` (test the procedure before relying on it).

## CI/CD (future)

Currently manual (`git pull` + `compose up`). Consider a GitHub Actions workflow
to build, run lint/tests, and deploy on push to `main`.
