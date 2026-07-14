# ADR-0001: CMS approach, database, and rollout

- **Status:** Accepted
- **Date:** 2026-07-14
- **Deciders:** yvnalv (owner)

## Context

The portfolio (https://www.yvnalvworks.com) is fully static: projects, articles,
services, and home content are hard-coded across `src/data/*.ts`, per-project
`_content/*.tsx` components, and 9 near-identical `services/*/page.tsx` files.
Editing anything requires code changes, rebuild, and redeploy. This has already
produced bugs (2 article links 404) and inconsistencies (3 different contact
emails). The owner wants to manage all content from an admin UI.

Existing infrastructure: a DigitalOcean droplet running Docker Compose (Next.js
app + nginx + Let's Encrypt). The owner wants to stay self-hosted.

## Decision

1. Adopt **Payload CMS 3, embedded in the existing Next.js app** (App Router).
2. Use **PostgreSQL**, self-hosted as a container in the same Docker Compose stack.
3. Migrate in **phases**: `projects` + `articles` first, then `services`, then
   home/contact/site-settings.

## Options considered

1. **Payload CMS 3 (embedded)** — *chosen.*
   - Pros: runs inside the same Next app (one deployment), full `/admin` out of
     the box, Postgres-backed, self-hostable in the current Docker stack, App
     Router native, content stays on the droplet.
   - Cons: couples CMS lifecycle to the app; adds a DB to operate/back up.
2. **Hosted headless CMS (e.g. Sanity/Contentful)**
   - Pros: least ops, polished editor, no DB to run.
   - Cons: another vendor + free-tier dependency; content lives off the droplet;
     conflicts with the self-hosting preference.
3. **Custom admin + Prisma/Postgres**
   - Pros: maximum control.
   - Cons: build and secure every admin screen and auth from scratch — most work,
     highest risk, slowest to value.

## Consequences

- Positive: single deployment and repo; owner edits content without code; content
  self-hosted; clear path to remove all hard-coded content and duplication.
- Negative / trade-offs: must operate Postgres (backups, migrations); admin/DB
  raise the security bar (see [SECURITY.md](../SECURITY.md)); embedding couples
  CMS upgrades to app upgrades.
- Follow-ups: add Postgres to Compose (M0); define collections
  ([CONTENT_MODEL.md](../CONTENT_MODEL.md)); seed existing content; harden
  headers/non-root/standalone image (M4).

## References

- [PRD](../PRD.md), [ROADMAP](../ROADMAP.md), [ARCHITECTURE](../ARCHITECTURE.md),
  [DATABASE](../DATABASE.md), [SECURITY](../SECURITY.md)
