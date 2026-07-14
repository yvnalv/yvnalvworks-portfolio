# Changelog

All notable changes to this project are documented here.
Format loosely follows [Keep a Changelog](https://keepachangelog.com/);
dates are `YYYY-MM-DD`.

## [Unreleased]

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

### Changed
- Pinned **Next.js to `~15.4.11`** (Payload 3.86 peer requirement); bumped
  `eslint-config-next` to match.
- `next.config.ts` wrapped with `withPayload`.

### Verified
- Locally: `/admin` boots, Payload created its schema in Postgres, admin
  registration + login work, and all existing public pages still render (200).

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
