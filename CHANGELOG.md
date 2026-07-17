# Changelog

All notable changes to this project are documented here.
Format loosely follows [Keep a Changelog](https://keepachangelog.com/);
dates are `YYYY-MM-DD`.

## [Unreleased]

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
