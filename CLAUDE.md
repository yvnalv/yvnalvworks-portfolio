# CLAUDE.md

Guidance for Claude Code (and humans) working in this repo.

## What this is

Personal portfolio for **yvnalvworks** (Yovan Alvianto), live at
https://www.yvnalvworks.com. Next.js 15 (App Router) + React 19 + Tailwind 4 +
TypeScript. Self-hosted on a DigitalOcean droplet via Docker Compose (app +
nginx + Let's Encrypt).

## Current direction

Migrating from a **static, hard-coded** site to a **CMS-driven** one using
**Payload CMS 3** (embedded in this Next app) with **Postgres** in the Docker
stack. Rollout is **phased**: projects & articles first.

**Read [docs/STATUS.md](docs/STATUS.md) first** for where things stand, then
[docs/ROADMAP.md](docs/ROADMAP.md). The docs index is [docs/README.md](docs/README.md).

## Key facts

- Content today lives in three places (all being migrated): `src/data/*.ts`,
  `src/app/projects/_content/*.tsx`, and `src/app/services/*/page.tsx`.
- Deployment specifics and ops runbook: root [README.md](README.md) and
  [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
- Content model (Payload collections): [docs/CONTENT_MODEL.md](docs/CONTENT_MODEL.md).

## Conventions

- Follow [docs/CODING_STANDARDS.md](docs/CODING_STANDARDS.md) — notably: no raw
  color literals (use theme tokens), prefer server components, one template per
  content type (no page duplication).
- After M1+, **content changes go through the CMS `/admin`, not the repo.** Do not
  re-introduce hard-coded content pages.
- Update the relevant `docs/*` and [CHANGELOG.md](CHANGELOG.md) when behavior or
  architecture changes. Significant decisions → [docs/DECISIONS.md](docs/DECISIONS.md)
  (+ an ADR if architectural).

## Guardrails

- Preserve existing URLs/slugs (SEO) during migration.
- Never commit secrets; `.env*` is gitignored (`.env.prod.example` is the template).
- Postgres must never be published to the host/public.

## Common commands

```bash
npm run dev     # local dev (turbopack)
npm run build   # production build
npm run lint    # eslint
```
