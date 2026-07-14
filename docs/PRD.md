# Product Requirements — CMS Migration

## Problem

The portfolio is fully static: every project, article, and service page is
hard-coded in TSX across three inconsistent layers (`src/data/*`, per-project
`_content` components, per-service pages). Updating content requires editing
code, rebuilding, and redeploying. This is slow, error-prone (already caused
404s and duplicated/inconsistent data), and blocks the owner from publishing
without a developer workflow.

## Goal

Let the owner **create, edit, and publish all site content from an admin UI**,
without touching code or redeploying, while keeping the current design, URLs,
SEO, and self-hosted deployment model.

## Users

- **Owner/admin (Yovan)** — the only content editor. Needs a simple, reliable
  admin to manage projects, articles, services, and site settings.
- **Public visitors** — see the same fast, statically-rendered pages as today.

## In scope

- Admin UI (Payload `/admin`) with authentication.
- Content collections: `projects`, `articles`, `services`, plus global
  `site-settings` (contact email, socials, hero copy).
- Media/image uploads managed through the CMS.
- Public pages rendered from CMS data, preserving existing URLs and design.
- Draft vs. published state for content.
- Postgres database in the existing Docker stack, with a backup routine.

## Out of scope (for now)

- Multi-user roles / editorial workflow beyond a single admin.
- Comments, search-as-a-service, analytics dashboards.
- Multi-language / i18n.
- Public user accounts.

## Constraints

- Must remain **self-hosted** on the existing DigitalOcean droplet (Docker + nginx).
- Must not regress SEO (metadata, Open Graph, sitemap) or existing URLs.
- Runs acceptably on a small droplet (watch memory during builds).

## Success criteria

- Owner can add a new project or article end-to-end from `/admin` and see it
  live with correct SEO metadata — no code change, no manual redeploy of content.
- No hard-coded content pages remain for projects/articles/services.
- All existing public URLs still resolve (no new 404s); the 2 currently-broken
  article links are fixed.
- Single source of truth for contact email and social links.

## Non-goals / anti-requirements

- Do not introduce a second hosting provider or move content off the droplet.
- Do not over-engineer roles/workflow for a one-person site.
