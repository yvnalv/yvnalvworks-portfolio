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

**Test the URL the page actually emits, not one you construct.** A real bug
(all content images 400'd through `/_next/image`) was missed because the check
hit a hand-typed *relative* URL while the page rendered *absolute* ones. Extract
the real `src`/`href` from the rendered HTML, and assert images rendered
(`img.naturalWidth > 0`) after **scrolling** — Next images are lazy-loaded, so an
offscreen image reads as "not loaded" until it enters the viewport.

**Any change touching the admin, layouts, or client components must be checked
in a real browser** (console + page errors), not just with `curl`. A headless
check via `playwright-core` driving the installed Edge/Chrome is enough:

- load the page, capture `console` (type `error`) and `pageerror` events
- log in and open an editor screen — the login page alone does not exercise
  lexical/blocks
- assert the expected widget mounted (e.g. `.rich-text-lexical`, `.blocks-field`)

## Smoke test (`npm run smoke`)

`scripts/smoke.mjs` is a dependency-free HTTP check (M4): it verifies key routes
return the right status, drafts stay private (404), a few content strings are
present, and the nginx security headers are in front. Run it against any base URL:

```bash
BASE_URL=http://localhost:8080 npm run smoke          # local Docker stack
BASE_URL=https://www.yvnalvworks.com npm run smoke    # after deploy
```

It does **not** exercise the admin's JavaScript — pair it with the browser check
below for anything touching the admin, layouts, or client components.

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
