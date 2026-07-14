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

- Use Payload's migration workflow (`payload migrate:create`, `payload migrate`).
- Migrations are committed to the repo and run on deploy **before** the app
  starts serving.
- Never rely on auto-schema-push in production.

## Backups

Not yet implemented — tracked in [ROADMAP.md](ROADMAP.md) M4.

Planned:

- Daily `pg_dump` to a file on the droplet (and ideally off-box), via cron,
  mirroring the existing Let's Encrypt renewal cron pattern.
- Documented **restore** procedure (test it at least once).
- Retention: keep N daily dumps; rotate.

Example (to be scripted):

```bash
docker compose exec -T postgres pg_dump -U "$POSTGRES_USER" yvnalvworks \
  | gzip > "backups/yvnalvworks-$(date +%F).sql.gz"
```

## Local development

- Bring up Postgres via `docker-compose.yml` (add the service in M0).
- Alternatively a local Postgres, but Docker keeps parity with prod.

## Seeding

A one-time seed script imports existing hard-coded content (projects, articles,
services) into the DB during M1/M2. See [ROADMAP.md](ROADMAP.md).
