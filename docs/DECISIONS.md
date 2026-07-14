# Decisions Log

One line per significant decision. Architectural decisions link to a full
[ADR](adr/).

| Date | Decision | Rationale | Ref |
| --- | --- | --- | --- |
| 2026-07-14 | Migrate from static site to a CMS-driven site | Content is hard-coded across 3 layers; owner needs to edit/publish without code changes | [PRD](PRD.md) |
| 2026-07-14 | Use **Payload CMS 3** (embedded in the Next.js app) | One deployment, self-hostable in existing Docker stack, full `/admin` UI, App Router native | [ADR-0001](adr/0001-cms-choice.md) |
| 2026-07-14 | Database: **Postgres in Docker** on the droplet | Keep everything self-hosted in one stack; no external vendor | [ADR-0001](adr/0001-cms-choice.md) |
| 2026-07-14 | **Phased** rollout: projects & articles first | Ship value early, lower risk, mixed static/dynamic acceptable during transition | [ROADMAP](ROADMAP.md) |
