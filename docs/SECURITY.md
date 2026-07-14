# Security

## Current state (findings from 2026-07-14 review)

- **No security headers** — nginx/Next set none (no HSTS, CSP, X-Frame-Options,
  X-Content-Type-Options, Referrer-Policy).
- **Docker runs as root** — the runner stage never drops to `USER node`.
- **Inconsistent contact emails** hard-coded across pages.
- TLS is correctly configured (TLS 1.2/1.3, Let's Encrypt, HTTP→HTTPS redirect).
- No public API/admin yet, so attack surface is currently small.

The CMS migration **adds an admin and a database**, which raises the stakes —
this doc must be satisfied before/at cutover (M4).

## Authentication

- Payload built-in auth for `/admin`. Single admin user initially.
- Strong password; consider enabling 2FA if/when available.
- Session/cookie security: httpOnly, Secure, SameSite; HTTPS-only.

## Secrets

Stored in `.env` (dev) / `.env.prod` (prod), gitignored. Never commit real
secrets; keep `.env.prod.example` as the template.

Required secrets:

- `PAYLOAD_SECRET` — long random string (signing).
- `DATABASE_URI` / `POSTGRES_PASSWORD` — DB credentials.
- `LETSENCRYPT_EMAIL`, domains (existing).

## Network

- Postgres is **not** exposed to the host/public — internal Compose network only.
- Only nginx publishes ports (80/443).

## HTTP security headers (to add — M4)

Add in nginx (or Next `headers()`):

- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY` (or `frame-ancestors` via CSP)
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Content-Security-Policy` — scope carefully so Payload admin still works.
- `Permissions-Policy` — disable unused features.

## Container hardening (M4)

- Run app as non-root (`USER node`).
- Use `output: 'standalone'` to ship a minimal image (less surface).
- Pin base image digests; keep `postgres`/`nginx`/`node` patched.

## Input & access control

- Enforce Payload `access` rules per collection (public sees published only).
- Validate inputs on any custom route.
- Rate-limit admin/login and any write endpoints at nginx once admin is live.

## Data & privacy

- Contact email(s) become a CMS setting — reduces scraping of hard-coded strings
  and centralizes them.
- Regular Postgres backups (see [DATABASE.md](DATABASE.md)); protect backup files.

## Checklist before CMS goes to prod

- [ ] `PAYLOAD_SECRET` set to a strong random value in prod
- [ ] Postgres not published to host
- [ ] Admin behind HTTPS with secure cookies
- [ ] Security headers live and verified by a scan
- [ ] App container runs as non-root
- [ ] Backup + restore tested
