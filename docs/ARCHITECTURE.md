# Architecture

## Current (static)

```
Browser ──HTTPS──> nginx (droplet) ──proxy──> Next.js app (Node, :3000)
                     │                          │
                     ├─ TLS termination         └─ App Router pages, all content
                     ├─ Let's Encrypt (certbot)     hard-coded in TSX + src/data/*
                     └─ HTTP→HTTPS redirect
```

- **Framework:** Next.js 15 (App Router), React 19, Tailwind 4, TypeScript.
- **Content:** hard-coded — `src/data/*.ts` metadata + per-project `_content`
  components + per-service pages.
- **Deploy:** Docker Compose (app + nginx [+ certbot]) on a DigitalOcean droplet.
- **Images:** `next.config.ts` sets `images.unoptimized = true`.

## Target (CMS-driven)

```
Browser ──HTTPS──> nginx ──proxy──> Next.js app (Node, :3000)
                                     │
                                     ├─ /(public)  data-driven pages
                                     │     └─ read via Payload Local API (in-process)
                                     ├─ /admin      Payload admin UI
                                     └─ /api/...     Payload REST/GraphQL
                                            │
                                            └──> Postgres (Docker container, :5432)
                                                    └─ volume: pg data
                                    Media uploads ──> volume (or /public/media)
```

Key point: **Payload runs in the same Next.js process** — no separate backend
service. Public pages call Payload's **Local API** in-process (no network hop),
so rendering stays fast and can be statically/ISR-rendered.

### Request flows

- **Public page** (`/projects/[slug]`): Next server component → Payload Local
  API → Postgres → render template → HTML. Cached/ISR where possible.
- **Editing** (`/admin`): Payload admin UI → Payload REST → Postgres.
- **Media**: uploaded via admin → stored on a volume, served as static assets.

## Rendering strategy

- Public content pages: **static / ISR** (revalidate on publish) for speed and
  SEO. Avoid making the whole site dynamic just because there's a DB.
- Admin and API routes: dynamic (Node runtime).

## Deployment topology (target)

Docker Compose services:

| Service   | Image / build        | Notes |
| --------- | -------------------- | ----- |
| `app`     | this repo (Next+Payload) | needs `DATABASE_URL`, `PAYLOAD_SECRET` |
| `postgres`| `postgres:16-alpine` | data volume, not exposed publicly |
| `nginx`   | `nginx:1.27-alpine`  | TLS, proxy to `app` |
| `certbot` | `certbot/certbot`    | cert issuance/renewal (prod only) |

Postgres is **only reachable inside the Compose network** — never published to
the host/public.

## Cross-cutting

- **Auth:** Payload's built-in auth for the admin (single admin user).
- **Secrets:** `.env.prod` (gitignored) — `DATABASE_URL`, `PAYLOAD_SECRET`,
  Postgres credentials. See [SECURITY.md](SECURITY.md).
- **SEO:** `generateMetadata` reads from CMS; sitemap generated from collections.
  See [SEO.md](SEO.md).

See [CONTENT_MODEL.md](CONTENT_MODEL.md) for collections and [DATABASE.md](DATABASE.md)
for DB/migrations/backups.
