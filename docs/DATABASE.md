# Database

**Engine:** PostgreSQL (target: `postgres:16-alpine`), self-hosted as a Docker
Compose service on the droplet. Managed by Payload via its Postgres adapter.

## Topology

- Runs as the `postgres` service inside the Compose network.
- **Never published to the host or public internet** — only `app` connects to it
  over the internal Docker network.
- Data persisted on a named volume (e.g. `pgdata`).

## Connection

The app reads a single `DATABASE_URI`:

```
postgresql://USER:PASSWORD@postgres:5432/yvnalvworks
```

Set via `.env` (dev) / `.env.prod` (prod), never committed. See [SECURITY.md](SECURITY.md).

## Schema ownership

Payload owns the schema. Tables are derived from the collections/globals in
[CONTENT_MODEL.md](CONTENT_MODEL.md). Do not hand-edit tables; change the
Payload config and generate a migration.

## Migrations

- Use Payload's migration workflow. Files live in `src/migrations/` (set via
  `db.migrationDir` in `payload.config.ts`) and are committed to the repo.
- **Create** after changing collections: `npm run payload -- migrate:create <name>`.
- **Apply**: `payload migrate`. This runs automatically on container startup via
  `docker-entrypoint.sh`, before `next start` — so deploys apply pending
  migrations before serving.
- Never rely on auto-schema-push in production (production builds don't push).
- The initial migration (`20260714_*_initial`) creates the `users` and `media`
  collections plus Payload's internal tables.

> Note: the Payload CLI requires the project to be an ES module
> (`"type": "module"`), otherwise it fails on Node ≥20.19/24. This is already set.

## Production note (shared Postgres)

In production the portfolio does **not** run its own Postgres. It shares the
droplet's `postgres` container with n8n and accountrack, using its own database
**`portfolio`** (`DATABASE_URI=postgres://<user>:<pass>@postgres:5432/portfolio`).
The repo's compose Postgres is for local development only —
see [DEPLOYMENT.md](DEPLOYMENT.md).

Backing up in production therefore targets that database directly:

```bash
docker exec postgres pg_dump -U <user> portfolio | gzip > ~/backups/portfolio_$(date +%F).sql.gz
```

## Backups

Implemented in M4: **`scripts/backup-postgres.sh`** dumps the DB to a gzipped
file under `backups/` (gitignored) and prunes dumps older than
`RETENTION_DAYS` (default 14). It fails loudly if the dump is suspiciously small.

> The script assumes the **standalone** compose files, so it is used for
> local/standalone setups. On the shared droplet use the `docker exec postgres
> pg_dump …` form above.

Run manually:

```bash
ENV_FILE=.env.prod ./scripts/backup-postgres.sh
```

Schedule daily on the droplet (mirrors the Let's Encrypt renewal cron):

```cron
30 3 * * * cd /root/app && ENV_FILE=.env.prod ./scripts/backup-postgres.sh >> /var/log/pg-backup.log 2>&1
```

### Restore (tested)

```bash
# 1. create a fresh database (or drop/recreate the existing one)
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml \
  exec -T postgres psql -U "$POSTGRES_USER" -d postgres -c "create database restore_test"

# 2. pipe a dump into it
gunzip -c backups/yvnalvworks_YYYYMMDD_HHMMSS.sql.gz | \
  docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml \
  exec -T postgres psql -U "$POSTGRES_USER" -d restore_test
```

> Verified locally (M4): a full dump → restore into a scratch DB reproduced all
> row counts (projects, articles, services, media, users). `DROP DATABASE` can't
> run in a multi-statement `psql -c`; issue it as its own command.
>
> Uploaded **media files** live on the `media` Docker volume, not in Postgres —
> back that up too (e.g. `docker run --rm -v <proj>_media:/m -v "$PWD/backups":/b
> alpine tar czf /b/media_$(date +%F).tgz -C /m .`).

## Local development

- Bring up Postgres via `docker-compose.yml` (add the service in M0).
- Alternatively a local Postgres, but Docker keeps parity with prod.

## Seeding

A one-time seed script imports existing hard-coded content (projects, articles,
services) into the DB during M1/M2. See [ROADMAP.md](ROADMAP.md).
