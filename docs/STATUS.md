# Status

_Last updated: 2026-07-14_

## Where we are

The site is **live** at https://www.yvnalvworks.com, still serving the old
static build — **nothing has been deployed**. All CMS work is local-only until
the owner says otherwise.

**M0–M4 are complete (locally). The CMS migration is functionally done.** Payload
CMS 3 is embedded in the app with Postgres in the Docker stack; projects,
articles, services and site settings are all CMS-driven; and the stack is
production-hardened (non-root container, nginx security headers, Postgres
backups, image optimization). No hard-coded content pages remain (except the
static `/resume` document).

Also added pre-deploy polish: **`sitemap.xml` + `robots.txt`** (robots hides
`/admin`), a **branded 404** page, and a **first-deploy runbook** in
[DEPLOYMENT.md](DEPLOYMENT.md).

**Next: deploy to the droplet** — the owner will schedule this. Follow the
runbook in [DEPLOYMENT.md](DEPLOYMENT.md). The one thing to do in git first:
**merge `docs/cms-migration-plan` → `main`** (the droplet deploys from `main`).
Before cutover, set a strong `PAYLOAD_SECRET` and `POSTGRES_PASSWORD` in
`.env.prod`, and create the admin user on the droplet's fresh DB (see the
[SECURITY.md](SECURITY.md) checklist).

## Decisions locked (2026-07-14)

- **CMS:** Payload CMS 3, embedded in the existing Next.js app (see [ADR-0001](adr/0001-cms-choice.md)).
- **Database:** Postgres, self-hosted as a container in the existing Docker Compose stack.
- **Rollout:** Phased — `projects` and `articles` first, then `services`, then home/contact.

## M4 — Hardening & polish (complete, 2026-07-17)

- nginx security headers (HSTS on HTTPS, nosniff, X-Frame-Options,
  Referrer-Policy, Permissions-Policy, CSP). CSP verified in-browser against the
  admin editor — no violations (admin avatar set to Payload's built-in default
  to keep `img-src` tight).
- App container runs **non-root** (`USER node`); media volume node-owned/writable.
- Next image optimization re-enabled (serves avif/webp).
- `scripts/backup-postgres.sh` (gzip + rotation) with a **tested** restore.
- `npm run smoke` — 12 HTTP checks, all passing against the Docker stack.
- Deferred `output: 'standalone'` (breaks the migrate CLI).

## M3 — Site settings & home (complete, 2026-07-17)

- `site-settings` global: contact email, socials, hero copy, optional
  profile-image and resume uploads. Read via `src/lib/settings.ts` (cached,
  with fallbacks). Seeded with the current values.
- Consolidated the contact email to **`yvnalvworks@gmail.com`** across Hero,
  Footer, Contact, Services (index + detail) and Articles.
- Fixed the Footer's **empty placeholder** social links and its broken
  `/#services` / `/#contact` nav anchors.
- `(frontend)` segment made `force-dynamic` (the Footer reads the CMS).
- Verified in-browser (no errors) and confirmed a settings change propagates
  live with no rebuild.

## M2 — Services in the CMS (complete, 2026-07-17)

- `services` collection with fixed fields + a `featuredProjects` relationship to
  the projects collection ([CONTENT_MODEL.md](CONTENT_MODEL.md)).
- Seeded all 9 services (`npm run seed`), linking 24 featured-project relations.
- One service detail template + a CMS-driven index replaced the 9 hard-coded
  pages (~220 lines each). Deleted those pages and the now-unused
  `getFeaturedProjects` helper.
- **All 9 services now appear on the index** — the 4 that were reachable only by
  direct URL (data-collection, data-preprocessing, deployment-apis,
  digital-transformation) are surfaced.

### Verified in a headless browser (Docker stack)

- Index shows 9 service cards incl. the 4 rescued orphans; zero console errors.
- A detail page renders all 6 sections, the correct featured projects, and the
  per-service CTA/heading ("Related Projects" vs "Featured Projects").
- Per-service `mailto:` subject/body preserved.

### Still hard-coded (deferred to M3)

- The contact **email address** (`yvnalvworks@gmail.com`) across services,
  articles, contact. Only subjects/bodies are in the CMS.
- The services index's "How projects typically run" / "What to prepare" copy.

## M1 — Projects & articles in the CMS (complete, 2026-07-15)

- Reusable foundation: `src/fields` (slug/tags/SEO), `src/blocks` (section
  library), `src/lib/editor.ts` (long-form + prose editors), `RichText`
  renderer, `src/lib/content.ts` (query helpers), `publishedOnly` access.
- **Projects** = ordered section blocks; **Articles** = free-form Medium-style
  rich text ([ADR-0002](adr/0002-project-body-blocks.md)).
- Seeded 8 projects + 3 articles + 22 media via `npm run seed`. Slugs unchanged.
- Deleted `src/data/*` and the 8 `_content/*.tsx` files; 9 service pages and the
  home sections now read from the CMS.

### Verified in the full Docker stack

- All routes 200 through nginx (home, projects, all 8 project pages, articles,
  services, contact, resume, `/admin`).
- Sections render in the original order, including the ASCII Architecture
  diagrams and the Challenges/Impact sections.
- Draft articles return **404** publicly — access control works.
- Each project has its **own** cover image; media served over HTTP.
- SEO metadata + Open Graph generated from CMS fields.

### Content changes made during migration (disclosed)

- **Broken screenshots removed.** Car Price (5) and Price Tracker (5) referenced
  `car-price/` and `price-tracker/` folders that **don't exist on disk**, and
  VialVision referenced 3 missing files — these are 404s on the live site today.
  Those two carousels are dropped; VialVision keeps its one real image.
- **Two articles are now drafts.** `used-car-price-prediction` and
  `energy-monitoring-system` were listed but had no page (they 404'd). They were
  seeded as drafts with a placeholder paragraph — write them in `/admin` to
  publish. Their content was **not** invented.
- **Project tags unified.** Cards and detail pages had different hard-coded tag
  sets; the richer detail-page tags are now used everywhere. Editable in `/admin`.
- `Diagram3` added to the card icon map (Genome Visualization had no icon).

## Previous milestone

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
