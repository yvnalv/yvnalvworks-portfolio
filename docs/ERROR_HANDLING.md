# Error Handling

Conventions for handling and surfacing errors.

## Pages

- Use Next's `not-found` for missing content: unknown project/article/service
  slug → `notFound()` (already used in `projects/[slug]/page.tsx`).
- Add `app/not-found.tsx` (custom 404) and `app/error.tsx` (error boundary) with
  on-brand styling — currently missing.
- After migration, a published-only query returning nothing → `notFound()`,
  never a blank page.

## Data access

- Wrap Payload Local API calls in server components; on failure, fail the request
  cleanly (error boundary) rather than rendering partial/broken UI.
- Do not leak stack traces or DB errors to the client in production.

## Custom API routes

- Return proper HTTP status codes (400 invalid input, 401/403 auth, 404 missing,
  500 unexpected).
- JSON error shape: `{ error: { message, code? } }`.
- Log server-side with enough context to debug; never echo secrets.

## Build & deploy

- Migrations must succeed before the app serves (fail the deploy otherwise).
- A failed content fetch at build time (ISR) should fall back gracefully, not
  crash the whole build.

## Logging

- Server logs go to stdout (captured by `docker compose logs`).
- Keep logs free of PII/secrets.

## To add

- [ ] `app/not-found.tsx`
- [ ] `app/error.tsx`
- [ ] Consistent JSON error helper for custom routes
