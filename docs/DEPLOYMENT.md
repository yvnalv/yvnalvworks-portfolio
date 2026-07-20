# Deployment

**Status: deployed.** The CMS stack is live at https://www.yvnalvworks.com.

There are two very different environments. Read the right one.

| | Local dev | Production |
| --- | --- | --- |
| Compose files | this repo's `docker-compose.yml` (+ auto-loaded `docker-compose.override.yml`) | a **hand-maintained** `~/app/docker-compose.yml` on the droplet (not from this repo) |
| App | built from source (`build:`) | **pulled image** `ghcr.io/yvnalv/yvnalvworks-portfolio:latest` |
| Postgres | own container, DB `yvnalvworks` | **shared** `postgres` container, DB **`portfolio`** |
| nginx | `nginx/default.conf`, port 8080 | shared multi-domain `~/app/nginx/default.conf`, ports 80/443 |

## Production topology (shared droplet)

The droplet hosts **several apps behind one nginx**: the portfolio, `n8n`, and
`accountrack` — plus one **shared Postgres** container serving all of them.

```
Internet ──443──> nginx (shared, ~/app/nginx/default.conf)
                   ├── yvnalvworks.com / www  -> app:3000        (this project)
                   ├── n8n.yvnalvworks.com    -> n8n:5678
                   └── accountrack…           -> accountrack-web:80
                                   │
   app (ghcr.io image, non-root) ──┼──> postgres:5432  db "portfolio"
   media uploads -> volume portfolio_media
```

Key differences from this repo's own compose files: production does **not** use
`docker-compose.prod.yml`, `nginx/prod-*.conf`, or a dedicated Postgres. Those
remain for local/standalone use.

## The image is built by CI, never on the droplet

The droplet has **1 GB RAM and is already swapping**. `next build` (Next +
Payload) needs ~1–2 GB, so building there would OOM and could take the other
apps down with it.

`.github/workflows/build-image.yml` builds on GitHub runners and pushes
`ghcr.io/<owner>/yvnalvworks-portfolio:latest` (+ a short-sha tag) on every push
to `main`. The droplet only pulls. **Never run `docker compose build` on the droplet.**

## Routine update (the normal flow)

1. Merge to `main` → the Action builds and pushes `:latest`. Wait for it to go green.
2. On the droplet:
   ```bash
   cd ~/app
   docker compose pull app
   docker compose up -d app
   docker exec yvnalvworks-nginx nginx -s reload   # re-resolve the new container IP
   ```
3. Verify: `BASE_URL=https://www.yvnalvworks.com npm run smoke`

> **Always reload nginx after recreating `app`.** nginx resolves `proxy_pass
> http://app:3000` once and caches the IP; a recreated container gets a new IP,
> so without a reload you get 502s.

> **Only ever build/deploy from `main`.** `workflow_dispatch` lets you run the
> build from any branch — doing so publishes `:latest` from un-merged code, and
> the next push to `main` silently reverts it.

## Production app service (reference)

In the droplet's hand-maintained `~/app/docker-compose.yml`:

```yaml
  app:
    image: ghcr.io/yvnalv/yvnalvworks-portfolio:latest
    container_name: yvnalvworks-app
    restart: unless-stopped
    mem_limit: 512m
    depends_on:
      postgres:
        condition: service_healthy
    environment:
      - NODE_ENV=production
      - PORT=3000
      - DATABASE_URI=postgres://<user>:<pass>@postgres:5432/portfolio
      - PAYLOAD_SECRET=<openssl rand -hex 32>
      - NEXT_PUBLIC_SERVER_URL=https://www.yvnalvworks.com
    expose:
      - "3000"
    volumes:
      - portfolio_media:/app/public/media
```
Plus `portfolio_media:` in the top-level `volumes:`.

Migrations run automatically at container start (`docker-entrypoint.sh` →
`payload migrate`), so a deploy applies pending schema changes before serving.

## nginx (shared config)

The live config is **`~/app/nginx/default.conf`** — confirmed via
`docker inspect yvnalvworks-nginx` (it's what's mounted) and because it's the
only file containing the n8n/accountrack blocks.

The portfolio's `server { … server_name yvnalvworks.com www.yvnalvworks.com; }`
block carries `client_max_body_size 25m` (media uploads; the 1 MB default would
413) and the security headers (HSTS, nosniff, X-Frame-Options, Referrer-Policy,
Permissions-Policy, CSP). The n8n/accountrack blocks are deliberately untouched —
accountrack ships its own stricter CSP.

> ⚠️ **`NGINX_CONF` landmine.** `.env.prod` may set `NGINX_CONF=prod-https.conf`,
> but nginx actually runs `default.conf` (compose's fallback, because production
> commands don't pass `--env-file`). If anyone ever runs compose **with**
> `--env-file .env.prod`, nginx would switch to the repo template that knows
> nothing about n8n/accountrack and take them offline. Keep `.env.prod` set to
> `NGINX_CONF=default.conf`.

> nginx runs in a container — use `docker exec yvnalvworks-nginx nginx -t`, not
> `nginx -t` on the host (it isn't installed there).

## Backups (shared Postgres)

`scripts/backup-postgres.sh` assumes the **standalone** compose. On the shared
droplet, dump the `portfolio` database directly:

```bash
mkdir -p ~/backups
docker exec postgres pg_dump -U <user> portfolio | gzip > ~/backups/portfolio_$(date +%F).sql.gz
```
Nightly cron:
```cron
30 3 * * * docker exec postgres pg_dump -U <user> portfolio | gzip > ~/backups/portfolio_$(date +\%F).sql.gz
```
Restore procedure (tested): see [DATABASE.md](DATABASE.md). Uploaded **media**
lives on the `portfolio_media` volume, not in Postgres — back it up separately.

## First deploy (historical record)

Done once, on the existing droplet that previously served the static site:

1. CI built and pushed the image; droplet `docker pull`ed it.
2. `CREATE DATABASE portfolio` on the shared Postgres.
3. `app` service switched from `build:` to `image:` + CMS env + media volume.
4. `docker compose up -d app` → migrations applied to the fresh DB → `Ready`.
5. Admin user created via `/admin`; content seeded with
   `docker exec yvnalvworks-app node_modules/.bin/payload run src/seed/index.ts`.
6. Security headers + upload limit added to the portfolio nginx block; reloaded.

## Verification after any deploy

```bash
BASE_URL=https://www.yvnalvworks.com npm run smoke
```
Then in a browser (curl can't catch client-side errors — see [TESTING.md](TESTING.md)):
`/admin` loads and the editor works, images render, `/sitemap.xml` + `/robots.txt`
resolve, and n8n/accountrack still respond.

## Rollback

- **App:** re-deploy a previous image tag —
  `docker compose pull app` after pointing `image:` at `…:sha-<short>`, or revert
  the commit on `main` and let CI rebuild `:latest`.
- **nginx:** `cp nginx/default.conf.bak nginx/default.conf && docker exec yvnalvworks-nginx nginx -s reload`.
- **DB:** restore the latest `pg_dump` (see [DATABASE.md](DATABASE.md)).
- App rollbacks don't touch the database, so content survives.

## Known constraints

- **Memory.** 1 GB droplet, already swapping with n8n + accountrack + Postgres.
  The portfolio adds ~250–400 MB at runtime. It works, but a **2 GB upgrade**
  would give real headroom.
- Deferred: Next `output: 'standalone'` (it omits the Payload CLI the entrypoint
  needs for migrations), container healthchecks, pinned base-image digests.
