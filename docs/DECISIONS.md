# Decisions Log

One line per significant decision. Architectural decisions link to a full
[ADR](adr/).

| Date | Decision | Rationale | Ref |
| --- | --- | --- | --- |
| 2026-07-14 | Migrate from static site to a CMS-driven site | Content is hard-coded across 3 layers; owner needs to edit/publish without code changes | [PRD](PRD.md) |
| 2026-07-14 | Use **Payload CMS 3** (embedded in the Next.js app) | One deployment, self-hostable in existing Docker stack, full `/admin` UI, App Router native | [ADR-0001](adr/0001-cms-choice.md) |
| 2026-07-14 | Database: **Postgres in Docker** on the droplet | Keep everything self-hosted in one stack; no external vendor | [ADR-0001](adr/0001-cms-choice.md) |
| 2026-07-14 | **Phased** rollout: projects & articles first | Ship value early, lower risk, mixed static/dynamic acceptable during transition | [ROADMAP](ROADMAP.md) |
| 2026-07-14 | Pin **Next to `~15.4.11`** | Payload 3.86 `@payloadcms/next` peer range excludes Next 15.5.x; staying in 15.4.x avoids a Next 16 major upgrade | [STATUS](STATUS.md) |
| 2026-07-14 | Env var **`DATABASE_URI`** (not `DATABASE_URL`) | Matches Payload/adapter convention used in `payload.config.ts` | [DATABASE](DATABASE.md) |
| 2026-07-14 | Set **`"type": "module"`** in package.json | Required so the Payload CLI loads the TS config via ESM `import()`; otherwise `tsx` `require()`s lexical's top-level await and fails on Node ≥20.19/24 | [STATUS](STATUS.md) |
| 2026-07-14 | **Migrations** (not schema push) manage the DB; applied on container startup via `docker-entrypoint.sh` | Production `next start` does not auto-push schema; migrations are reproducible and run in every environment | [DEPLOYMENT](DEPLOYMENT.md) |
