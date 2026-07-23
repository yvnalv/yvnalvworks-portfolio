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

## M1 — Projects & articles in the CMS (first content cutover) ✅

- [x] Reusable foundation: `src/fields`, `src/blocks`, `src/lib/editor.ts`,
      `RichText` renderer, `src/lib/content.ts` query helpers, `publishedOnly` access
- [x] Define `projects` collection — ordered section blocks ([ADR-0002](adr/0002-project-body-blocks.md))
- [x] Define `articles` collection — free-form Medium-style rich text
- [x] Migrate existing 8 projects + 3 articles into the DB (`npm run seed`),
      including uploading 22 media files
- [x] Rebuild `/projects`, `/projects/[slug]`, `/articles`, `/articles/[slug]`
      as data-driven templates reading from Payload
- [x] Retire `src/data/*`, `src/app/projects/_content/*` (8 files), and the old
      hard-coded article page
- [x] Point the 9 service pages and the home sections at the CMS
- [x] **Fixed the 2 broken article links** — they had no body, so they are now
      drafts (not publicly listed) instead of 404s

**Done when:** projects & articles are fully editable from `/admin`, old URLs
resolve, and no hard-coded project/article content remains. _Verified in the
full Docker stack._

## M2 — Services in the CMS ✅

- [x] Define `services` collection (summary, intro, outcomes, use-cases,
      process, deliverables, CTA, inquiry email, `featuredProjects` relationship)
- [x] Replace the 9 duplicated service pages with one data-driven template +
      a CMS-driven index
- [x] Migrate all 9 services into the DB (`npm run seed`), linking 24
      featured-project relationships
- [x] Surface the 4 previously-orphaned services on the index (all 9 now listed)

**Done when:** all services render from one template + CMS data. _Verified in a
headless browser against the Docker stack: 9 cards on the index, all 6 sections
per page, correct featured projects, zero console errors._

## M3 — Site settings & home ✅

- [x] `site-settings` global: contact email, socials, hero copy, profile image,
      resume (uploads optional, fall back to bundled files)
- [x] Consolidate the inconsistent contact emails into one CMS setting
      (`yvnalvworks@gmail.com`)
- [x] Drive Hero, Footer, Contact, Services, Articles from the global
- [x] Fixed the Footer's empty placeholder social links (went nowhere)

**Done when:** contact email and hero copy are editable from `/admin`.
_Verified: a settings change propagates to the live site with no rebuild._

## M4 — Hardening & polish ✅

- [x] Security headers in nginx: HSTS (HTTPS), `nosniff`, `X-Frame-Options`,
      `Referrer-Policy`, `Permissions-Policy`, and a pragmatic CSP — verified in
      a browser to not break the Payload admin/editor
- [x] Run the app container as **non-root** (`USER node`) with a node-owned,
      writable media volume
- [x] Re-enable Next image optimization (drop `unoptimized`; serves avif/webp)
- [x] Postgres backup script (`scripts/backup-postgres.sh`) + cron + documented,
      **tested** restore ([DATABASE.md](DATABASE.md))
- [x] Dependency-free smoke test (`npm run smoke`)
- [ ] ~~`output: 'standalone'` image~~ — **deferred**: standalone ships a minimal
      traced `node_modules` that omits the Payload CLI our entrypoint uses for
      `payload migrate`. Would need a separate migration step; not worth the risk.
- [ ] CI — optional, not set up yet.

**Done when:** headers pass a scan, backups run automatically. _All verified in
the Docker stack; standalone intentionally skipped (see above)._

## M5 — Résumé in the CMS ✅

- [x] New `resume` global: summary, sidebar lists (skills, tools, languages,
      awards), experience + bullets, education, skill-proficiency bars,
      certificates
- [x] Reuse `site-settings` for the résumé's contact email + GitHub/LinkedIn
      (only `location`/`website` are resume-specific)
- [x] `src/lib/resume.ts` reader with fallbacks; page split into a server
      component + client `ResumeView` (framer-motion preserved)
- [x] Migration + idempotent seed block

**Done when:** the `/resume` page renders from the CMS and is editable at
`/admin`. _Verified: build clean, page renders CMS content with no errors._
This was the last hard-coded content page.

## M6 — Last static copy in the CMS ✅

- [x] Home Services teaser reads the `services` collection (top 5 by `order`)
      instead of a hard-coded array — server component + client `ServicesGrid`
- [x] Contact page microcopy → new `contactPage` group on `site-settings`
- [x] Services index "how it works" / "what to prepare" copy → new
      `servicesPage` group on `site-settings`
- [x] Migration + idempotent seed (backfills the new groups on existing rows)

**Done when:** no page hard-codes content that belongs in the CMS. _Verified:
build clean; home + contact + services render CMS copy._ Only layout chrome
(nav, footer, section labels) stays in code.

## Ready to deploy

M1–M6 complete. The CMS stack (app + postgres + nginx) is production-hardened
and verified locally. Deployment to the droplet follows the runbook in
[DEPLOYMENT.md](DEPLOYMENT.md) / root README — to be done when the owner says so.

## Later / maybe

- Editorial niceties (scheduled publish, previews)
- Search, tags landing pages
- Analytics
