# Testing

The project currently has **no automated tests**. This is acceptable while the
site is fully static, but the CMS migration introduces data access, access
control, and migrations that warrant at least a light test safety net.

## Strategy (proposed, phased)

### Now (M0–M1)

- **Typecheck** as the baseline gate: `tsc --noEmit`.
- **Lint**: `npm run lint`.
- Manual verification of each migrated page against the live site (see the
  `verify` skill / checklist below).

### M1+

- **Unit tests** for pure helpers (mailto builder, data mappers, seed transforms).
  Tooling: Vitest (fast, TS-friendly).
- **Access-control tests** for Payload collections: anonymous requests must see
  only `published` docs; drafts/private fields hidden.

### M4 (optional)

- **E2E smoke** with Playwright: home, a project detail, an article detail, and
  `/admin` login load and render.
- Run tests in CI on PRs.

## HTTP 200 is not "it works"

A page can return **200 and still be broken in the browser**. This happened for
real: `/admin` returned 200 to `curl` while throwing a client-side hydration
exception, because `curl` never executes JavaScript.

**Any change touching the admin, layouts, or client components must be checked
in a real browser** (console + page errors), not just with `curl`. A headless
check via `playwright-core` driving the installed Edge/Chrome is enough:

- load the page, capture `console` (type `error`) and `pageerror` events
- log in and open an editor screen — the login page alone does not exercise
  lexical/blocks
- assert the expected widget mounted (e.g. `.rich-text-lexical`, `.blocks-field`)

## Manual verification checklist (per migrated page)

- [ ] URL identical to before (SEO)
- [ ] Content renders correctly and matches source
- [ ] Metadata / OG tags present (`view-source`)
- [ ] No console errors
- [ ] Draft items are NOT publicly visible

## Migration-specific

- After seeding, diff rendered output against the current static pages to catch
  content loss.
- Test a full **backup → restore** of Postgres at least once (M4).
