# Documentation — yvnalvworks Portfolio

Documentation for the yvnalvworks portfolio website and its migration from a
static, hard-coded site to a **CMS-driven** site powered by **Payload CMS 3**
(embedded in the Next.js app) with **Postgres** running in the droplet's Docker
stack.

## Start here

- **[STATUS.md](STATUS.md)** — where we are right now, current milestone, what's next.
- **[PRD.md](PRD.md)** — the problem, goals, and scope of the CMS work.
- **[ROADMAP.md](ROADMAP.md)** — phased plan and milestones.

## Design & reference

| Doc | Purpose |
| --- | --- |
| [ARCHITECTURE.md](ARCHITECTURE.md) | System shape, request flow, how Payload embeds in Next. |
| [MODULES.md](MODULES.md) | Map of app modules/components and their responsibilities. |
| [CONTENT_MODEL.md](CONTENT_MODEL.md) | Payload collections, fields, relationships (the heart of the CMS). |
| [DATABASE.md](DATABASE.md) | Postgres setup, migrations, backups. |
| [API_SPEC.md](API_SPEC.md) | Payload Local/REST API usage and any custom routes. |
| [SEO.md](SEO.md) | Metadata, sitemap, Open Graph strategy. |
| [SECURITY.md](SECURITY.md) | Auth, secrets, headers, hardening. |
| [ERROR_HANDLING.md](ERROR_HANDLING.md) | Error conventions, not-found, logging. |

## Process & operations

| Doc | Purpose |
| --- | --- |
| [CODING_STANDARDS.md](CODING_STANDARDS.md) | Conventions for TS/React/Tailwind in this repo. |
| [TESTING.md](TESTING.md) | Test strategy and tooling. |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Build, Docker, nginx, TLS, CMS/DB ops. |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Branching, commits, PR flow. |
| [DECISIONS.md](DECISIONS.md) | Log of significant decisions (summary). |
| [GLOSSARY.md](GLOSSARY.md) | Shared terms. |
| [adr/](adr/) | Architecture Decision Records (one file per decision). |

## Conventions

- Docs use **absolute dates** (YYYY-MM-DD), not "last week".
- Every significant decision gets a one-line entry in [DECISIONS.md](DECISIONS.md)
  and, if architectural, a full [ADR](adr/).
- Keep [STATUS.md](STATUS.md) current — it is the single source of "where are we".
