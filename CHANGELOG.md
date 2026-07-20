# Changelog

All notable changes to this project are documented here.
Format loosely follows [Keep a Changelog](https://keepachangelog.com/);
dates are `YYYY-MM-DD`.

## [Unreleased]

### Deployed
- **The CMS is live at https://www.yvnalvworks.com.** Deployed onto the existing
  shared droplet (alongside n8n + accountrack) using a **CI-built GHCR image**
  rather than building on the box — the 1 GB droplet can't run `next build`.
  Uses the **shared Postgres** with its own `portfolio` database, a
  `portfolio_media` volume, and the shared multi-domain `nginx/default.conf`.
- Security headers + `client_max_body_size 25m` added to the portfolio nginx
  block only (the 1 MB default would have blocked media uploads).
- Verified in production: smoke 12/12, no CSP violations, no broken images,
  drafts private, n8n/accountrack unaffected.
- `docs/DEPLOYMENT.md` rewritten to document the real shared-stack setup and the
  routine update flow (merge → CI builds → `pull` + `up -d app` + nginx reload).
### Fixed
- **Article/rich-text bodies rendered unstyled** (headings, lists and quotes
  looked like plain text). `RichText` passed both `className` and
  `disableContainer` to Payload's renderer — `disableContainer` removes the
  container div, so the typography classes were silently dropped and never
  reached the DOM. The wrapper `<div>` is now rendered by us. Verified via
  computed styles (h2 24px/600/white vs p 16px, `ul` list-style disc).

### Fixed (pre-deploy)
- **Postgres would have been published to the public internet in prod.** Docker
  Compose *concatenates* `ports` across files, so the prod override's `ports: []`
  did nothing and the base `5432:5432` survived (and Docker publishing bypasses
  `ufw`). Moved the dev-only host ports (Postgres 5432, nginx 8080) into an
  auto-loaded `docker-compose.override.yml`; base/prod publish nothing extra, so
  prod exposes only 80/443.
- **`.env.prod.example` named the wrong variable** for the public origin
  (`NEXT_PUBLIC_SERVER_URL` instead of `SITE_URL`, which is what compose reads) —
  would have made sitemap/robots/OG URLs point at `localhost:8080` in prod.

### Fixed
- **All content images were broken (400).** M3's Payload `serverURL` made media
  URLs absolute (`http://host/api/media/file/…`), and M4's image optimization
  then routed them through `/_next/image`, which rejects absolute (remote) URLs
  not in `remotePatterns`. Removed `serverURL` so media URLs are relative and
  optimize as same-origin. Open Graph URLs stay absolute via Next `metadataBase`.

### Added — pre-deploy polish
- `sitemap.xml` (from published projects/articles/services + static pages;
  drafts excluded) and `robots.txt` (disallows `/admin` and `/api/`, points to
  the sitemap).
- Branded 404 page for the `(frontend)` group, with a catch-all so every
  unmatched path returns a proper 404 with navbar + footer.
- First-deploy runbook for the CMS stack in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

### Added — M4: hardening & polish
- Security headers in nginx (both configs): HSTS (HTTPS only), `X-Content-Type-Options`,
  `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and a pragmatic CSP
  verified not to break the Payload admin/editor.
- App container now runs **non-root** (`USER node`, uid 1000) with a node-owned,
  writable media volume.
- `scripts/backup-postgres.sh` — gzipped `pg_dump` with rotation; restore
  procedure documented and tested.
- `npm run smoke` — dependency-free HTTP smoke test (routes, draft privacy,
  security headers).

### Changed
- Re-enabled Next image optimization (dropped `images.unoptimized`; serves
  avif/webp). Payload admin uses its built-in avatar (`admin.avatar: 'default'`)
  so no external Gravatar request is needed and the CSP stays tight.

### Deferred
- Next `output: 'standalone'` image — it omits the Payload CLI the entrypoint
  uses for `payload migrate`; would need a separate migration step.

### Added — M3: site settings
- `site-settings` global (contact email, social links, home hero copy, optional
  profile-image and resume uploads) editable at `/admin`, read via
  `src/lib/settings.ts` with fallbacks to the previous hard-coded values.

### Changed
- Hero, Footer, Contact, Services (index + detail) and Articles now read the
  contact email and socials from the global. **Consolidated the two contact
  addresses to `yvnalvworks@gmail.com`** (owner's choice).
- Home hero copy (name, headline, intro, profile image, resume) is CMS-driven.
- The whole `(frontend)` route segment is `force-dynamic` (the Footer reads the
  CMS), keeping the Docker image buildable without a database.

### Fixed
- The Footer's social links were **empty placeholders** (`github.com/`, …) that
  went nowhere — now point to the real profiles from the global.
- Footer nav pointed at `/#services` / `/#contact` anchors that don't exist on
  the home page; now link to `/services` and `/contact`.
- `/resume` contact email corrected to match (`yvnalvworks@gmail.com`).

### Added — M2: services are CMS-driven
- `services` collection with fixed fields (summary, intro, outcomes, use cases,
  process, deliverables, CTA, per-service inquiry email) and a
  `featuredProjects` **relationship** to the projects collection.
- One service detail template + a CMS-driven services index replace the 9
  hard-coded pages. All 9 services are now listed on the index (the 4 that were
  reachable only by direct URL are surfaced).
- Seed extended to import all 9 services and resolve featured-project relations.

### Changed
- `/services` and `/services/[slug]` now read from the CMS. Deleted the 9
  hard-coded service pages and the now-unused `getFeaturedProjects` helper.

### Added — M1: projects & articles are CMS-driven
- `projects` collection with an **ordered section-block** body (prose, bullet
  list, callout, diagram, showcase) and `articles` collection with a free-form
  **Medium-style** rich-text body. See [ADR-0002](docs/adr/0002-project-body-blocks.md).
- Reusable foundation: `src/fields` (slug/tags/SEO), `src/blocks` (section
  library reused by services in M2), `src/lib/editor.ts`, `src/components/RichText.tsx`,
  `src/lib/content.ts` query helpers, `src/lib/metadata.ts`, `publishedOnly` access.
- Seed script (`npm run seed`) importing the original 8 projects + 3 articles and
  uploading 22 media files, preserving every slug.
- Draft/publish via Payload versions; drafts are not publicly readable.

### Changed
- `/projects`, `/projects/[slug]`, `/articles`, `/articles/[slug]`, the home
  sections and the 9 service pages now read from the CMS.
- CMS-backed routes use `force-dynamic` so the Docker image builds without a
  database and content edits appear without a rebuild.
- Payload dev schema `push` disabled — all environments migrate.
- `metadataBase` set from `NEXT_PUBLIC_SERVER_URL` (fixes Open Graph URLs).
- `docker-entrypoint.sh` runs `payload migrate --force-accept-warning` so it can
  never hang on an interactive prompt.

### Removed
- `src/data/projects.ts`, `src/data/articles.ts`, the 8 `src/app/projects/_content/*.tsx`
  components, and the hard-coded `articles/inventory-forecasting` page.

### Fixed
- The two article links that 404'd (`used-car-price-prediction`,
  `energy-monitoring-system`) — they had no body and are now unpublished drafts.
- Showcase carousels that pointed at image folders which don't exist
  (`car-price/`, `price-tracker/`, 3 VialVision files) no longer render 404 images.
- Genome Visualization's missing card icon (`Diagram3`).

### Added
- `docs/` documentation set: project plan, roadmap, architecture, content model,
  security, deployment, and ADRs for the CMS migration.
- Decision to migrate to Payload CMS 3 + Postgres (self-hosted), phased rollout
  (see [ADR-0001](docs/adr/0001-cms-choice.md)).
- **M0 foundation:** Payload CMS 3 embedded in the Next.js app
  (`src/payload.config.ts`, `src/collections/{Users,Media}.ts`, `(payload)`
  route group with `/admin` + REST/GraphQL).
- Postgres service added to the Docker Compose stack (dev publishes a host port;
  prod keeps it internal-only) with a `pgdata` volume and healthcheck.
- Env scaffolding: `DATABASE_URI`, `PAYLOAD_SECRET`, `POSTGRES_*` in
  `.env.prod.example`; local `.env` (gitignored); `/public/media` gitignored.
- `payload`, `generate:types`, `generate:importmap` npm scripts.

- **Full local Docker stack:** `docker compose up -d --build` now runs
  `app` (Next+Payload) + `postgres` + `nginx`. The app image runs Payload
  migrations on startup (`docker-entrypoint.sh` → `payload migrate`) before
  serving. Media persists on a `media` volume.
- Initial Payload migration (`src/migrations/20260714_*_initial`) creating the
  `users` and `media` collections; `db.migrationDir` pinned to `src/migrations`.
- Committed generated `src/payload-types.ts`.

### Changed
- Pinned **Next.js to `~15.4.11`** (Payload 3.86 peer requirement); bumped
  `eslint-config-next` to match.
- `next.config.ts` wrapped with `withPayload`.
- **Set `"type": "module"`** in `package.json` — required so the Payload CLI
  loads the ESM config (fixes `ERR_REQUIRE_ASYNC_MODULE`/`ERR_REQUIRE_ESM` on
  Node ≥20.19/24). No CJS files in the repo, so this is safe.
- Dockerfile runner now includes `src/` + `tsconfig.json` and uses an entrypoint
  that migrates then starts; excluded `.env*`/`docs` from the build context.

### Verified
- Full Docker stack from a clean volume: migrations create the schema on first
  boot; all public pages, `/admin`, and the API return 200 through nginx; admin
  registration + login work. No regression to existing pages.

### Known issues (tracked for migration)
- 2 article links 404 (`used-car-price-prediction`, `energy-monitoring-system`)
  — no detail page exists.
- Inconsistent contact email across pages.
- Content duplication across 9 service pages.
- No security headers; Docker runs as root; `images.unoptimized` enabled.

## History (pre-changelog)

Prior work is captured in git history — static portfolio built with Next.js 15,
Dockerized, deployed to a DigitalOcean droplet with nginx + Let's Encrypt.
Notable commits: production Docker/nginx setup, HTTPS config, image path fixes.
