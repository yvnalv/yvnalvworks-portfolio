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
| 2026-07-15 | Project bodies are **ordered section blocks**; articles are **one free-form rich-text field** | 3 of 8 projects don't fit a fixed schema (Architecture/Challenges/Impact); articles are Medium-style long-form | [ADR-0002](adr/0002-project-body-blocks.md) |
| 2026-07-15 | Disable Payload's dev schema **push** (`push: false`) | Dev push drifts the DB, which then makes `payload migrate` prompt for confirmation and hang the container. Now every environment gets its schema from migrations | [DATABASE](DATABASE.md) |
| 2026-07-15 | CMS-backed pages are **`force-dynamic`** (not SSG/ISR) | Static generation would need a database during `docker build`; dynamic rendering keeps builds DB-free and makes content edits appear instantly. ISR is an M4 optimisation | [ARCHITECTURE](ARCHITECTURE.md) |
| 2026-07-15 | Seed dedupes media by **source path, never filename** | Every project's cover is literally `cover.png`; filename dedupe made all 8 projects share one image | [CONTENT_MODEL](CONTENT_MODEL.md) |
| 2026-07-17 | Services use **fixed fields**, not the block library | All 9 service pages share the exact same layout, so a fixed schema is simpler and enforces consistency; blocks suit the varied project narratives, not services | [CONTENT_MODEL](CONTENT_MODEL.md) |
| 2026-07-17 | Model **all 9** services and list all 9 on the index | The index previously showed only 5, leaving 4 detail pages reachable only by direct URL; surfacing all 9 fixes the orphans | [ROADMAP](ROADMAP.md) |
| 2026-07-17 | Standardise the contact email on **`yvnalvworks@gmail.com`** | The site had two addresses (`yvnalv@` on contact, `yvnalvworks@` elsewhere); owner chose the brand-consistent one | [CONTENT_MODEL](CONTENT_MODEL.md) |
| 2026-07-17 | The whole `(frontend)` segment is **`force-dynamic`** | The Footer (in the layout) reads site-settings from the CMS, so static prerender would need a DB at build time | [CONTENT_MODEL](CONTENT_MODEL.md) |
