# Roadmap

Phased migration from static site → Payload CMS. Each phase ships something
usable; the site stays live throughout (mixed static/dynamic is acceptable
during transition).

## M0 — Documentation & foundation ✅

- [x] Repo review + CMS decision ([ADR-0001](adr/0001-cms-choice.md))
- [x] `docs/` scaffold
- [x] Add Postgres to Docker Compose (dev + prod) with a data volume
- [x] Install Payload 3, boot `/admin`, create first admin user (verified locally)
- [x] Wire `DATABASE_URI` / `PAYLOAD_SECRET` into env handling

**Done when:** `/admin` loads locally and in prod, backed by Postgres.
_Local: done & verified. Prod deploy of the new stack happens alongside M1._

## M1 — Projects & articles in the CMS (first content cutover)

- [ ] Define `projects` collection ([CONTENT_MODEL.md](CONTENT_MODEL.md))
- [ ] Define `articles` collection (rich-text body)
- [ ] Migrate existing 8 projects + 3 articles into the DB (seed script)
- [ ] Rebuild `/projects`, `/projects/[slug]`, `/articles`, `/articles/[slug]`
      as data-driven templates reading from Payload
- [ ] Retire `src/data/projects.ts`, `src/data/articles.ts`, and
      `src/app/projects/_content/*`
- [ ] **Fix the 2 broken article links** by giving every listed article a real body

**Done when:** projects & articles are fully editable from `/admin`, old URLs
resolve, and no hard-coded project/article content remains.

## M2 — Services in the CMS

- [ ] Define `services` collection (outcomes, use-cases, process, deliverables,
      featured-project relationships)
- [ ] Replace the 9 duplicated service pages with one data-driven template
- [ ] Migrate all 9 services into the DB

**Done when:** all services render from one template + CMS data.

## M3 — Site settings & home

- [ ] `site-settings` global: contact email, socials, hero copy, resume link
- [ ] Consolidate the 3 hard-coded emails into one CMS setting
- [ ] Drive home/hero/contact from CMS

**Done when:** contact email and hero copy are editable from `/admin`.

## M4 — Hardening & polish

- [ ] Security headers (HSTS/CSP/X-Frame-Options/etc.) in nginx or Next
- [ ] Run Docker as non-root; switch to `output: 'standalone'` image
- [ ] Re-enable Next image optimization (drop `unoptimized`)
- [ ] Postgres backup cron + documented restore
- [ ] Basic tests (see [TESTING.md](TESTING.md)) and optional CI

**Done when:** headers pass a scan, backups run automatically, image is slim.

## Later / maybe

- Editorial niceties (scheduled publish, previews)
- Search, tags landing pages
- Analytics
