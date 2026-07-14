# Status

_Last updated: 2026-07-14_

## Where we are

The site is **live** at https://www.yvnalvworks.com — a static, hard-coded
Next.js 15 site deployed via Docker + nginx + Let's Encrypt on a DigitalOcean
droplet. All content (projects, articles, services, home) is hard-coded in TSX.

**M0 is complete:** Payload CMS 3 is now embedded in the app with a Postgres
container in the Docker stack, and `/admin` boots with working auth locally.
The public site is unchanged. Next up is **M1** — moving projects & articles
into the CMS.

## Decisions locked (2026-07-14)

- **CMS:** Payload CMS 3, embedded in the existing Next.js app (see [ADR-0001](adr/0001-cms-choice.md)).
- **Database:** Postgres, self-hosted as a container in the existing Docker Compose stack.
- **Rollout:** Phased — `projects` and `articles` first, then `services`, then home/contact.

## Current milestone

**M0 — Documentation & foundation** (complete)

- [x] Repo review (architecture, security, code style, deployment)
- [x] CMS approach decided
- [x] `docs/` scaffold created
- [x] Payload 3 + Postgres wired into the app and Compose stack
- [x] Admin user + auth working locally (`/admin` → 200, login returns JWT)

**Next milestone: M1 — projects & articles in the CMS.**

### M0 verification (2026-07-14, local)

Verified twice: (1) host `npm run dev` + Dockerized Postgres, and (2) the **full
Docker stack** (`app` + `postgres` + `nginx`) from a clean volume.

- Full stack via `docker compose up -d --build`: the `app` container runs
  `payload migrate` on startup (entrypoint), creating the schema on a fresh DB,
  then `next start` serves.
- Through nginx (`http://localhost:8080`): all public pages, `/admin`, and
  `/api/access` return **200**; `payload_migrations` shows the initial migration
  applied.
- Registered a **dev-only** admin (`dev@local.test`) and confirmed login returns
  a JWT. Throwaway local account — create your real admin via `/admin`.
- Existing public pages unchanged — no regression.

### M0 gotchas (recorded for prod)

- **Project is now an ES module** (`"type": "module"` in `package.json`). This
  was required to fix the Payload CLI, which otherwise fails on Node ≥20.19/24
  with `ERR_REQUIRE_ASYNC_MODULE` / `ERR_REQUIRE_ESM` (tsx `require()`-ing
  lexical's top-level await). With `type: module`, the CLI works on the host
  (Node 24) and in the Node 20 image. No CJS files exist in the repo, so this is
  safe.
- **Schema is managed by migrations, not push.** Production builds don't
  auto-push schema; `src/migrations/*` is generated with `payload migrate:create`
  and applied by `payload migrate` on container startup.
- **Next pinned to `~15.4.11`.** Payload 3.86's `@payloadcms/next` peer range
  excludes Next `15.5.x`.
- Local importMap set to `{}` (valid for built-in-field configs).
- Dev Postgres publishes on host **5433** (host 5432 was already in use);
  the full compose stack also uses `POSTGRES_PORT=5433`.
- Env var is **`DATABASE_URI`** (Payload convention), not `DATABASE_URL`.

## Known issues to fix during migration

- **Broken article links:** [articles.ts](../src/data/articles.ts) lists 3 articles but only
  `inventory-forecasting` has a detail page → 2 links 404. (see [ROADMAP.md](ROADMAP.md))
- **Inconsistent contact email** across pages (`yvnalv@gmail.com`,
  `yvnalvworks@gmail.com`) — consolidate to a single CMS-managed setting.
- **Content duplication:** 9 service pages (~220 lines each) share one layout.
- `images: { unoptimized: true }` disables Next image optimization needlessly.
- No security headers (HSTS/CSP/etc.); Docker runs as root.

## Next up

1. Add Postgres service to Compose + `DATABASE_URI` secret handling.
2. Install and configure Payload; boot `/admin`.
3. Define `projects` and `articles` collections (see [CONTENT_MODEL.md](CONTENT_MODEL.md)).

## Links

- Live site: https://www.yvnalvworks.com
- Roadmap: [ROADMAP.md](ROADMAP.md)
- Decisions: [DECISIONS.md](DECISIONS.md)
