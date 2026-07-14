# Status

_Last updated: 2026-07-14_

## Where we are

The site is **live** at https://www.yvnalvworks.com — a static, hard-coded
Next.js 15 site deployed via Docker + nginx + Let's Encrypt on a DigitalOcean
droplet. All content (projects, articles, services, home) is hard-coded in TSX.

We have just completed the **review and planning** stage and decided to migrate
to a CMS.

## Decisions locked (2026-07-14)

- **CMS:** Payload CMS 3, embedded in the existing Next.js app (see [ADR-0001](adr/0001-cms-choice.md)).
- **Database:** Postgres, self-hosted as a container in the existing Docker Compose stack.
- **Rollout:** Phased — `projects` and `articles` first, then `services`, then home/contact.

## Current milestone

**M0 — Documentation & foundation** (in progress)

- [x] Repo review (architecture, security, code style, deployment)
- [x] CMS approach decided
- [x] `docs/` scaffold created
- [ ] Payload + Postgres wired into the app and Compose stack
- [ ] Admin user + auth working locally

## Known issues to fix during migration

- **Broken article links:** [articles.ts](../src/data/articles.ts) lists 3 articles but only
  `inventory-forecasting` has a detail page → 2 links 404. (see [ROADMAP.md](ROADMAP.md))
- **Inconsistent contact email** across pages (`yvnalv@gmail.com`,
  `yvnalvworks@gmail.com`) — consolidate to a single CMS-managed setting.
- **Content duplication:** 9 service pages (~220 lines each) share one layout.
- `images: { unoptimized: true }` disables Next image optimization needlessly.
- No security headers (HSTS/CSP/etc.); Docker runs as root.

## Next up

1. Add Postgres service to Compose + `DATABASE_URL` secret handling.
2. Install and configure Payload; boot `/admin`.
3. Define `projects` and `articles` collections (see [CONTENT_MODEL.md](CONTENT_MODEL.md)).

## Links

- Live site: https://www.yvnalvworks.com
- Roadmap: [ROADMAP.md](ROADMAP.md)
- Decisions: [DECISIONS.md](DECISIONS.md)
