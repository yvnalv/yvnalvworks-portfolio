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

## HTTP security headers ✅ (M4)

Set in nginx — `nginx/default.conf` (local) and `nginx/prod-https.conf` (prod):

- `Strict-Transport-Security: max-age=63072000; includeSubDomains` — **HTTPS only**
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Content-Security-Policy` — pragmatic (allows `'unsafe-inline'`/`'unsafe-eval'`
  for scripts and `'unsafe-inline'` styles + `blob:` workers so the Payload admin
  and Next hydration work). **Verified in a browser** against the admin editor:
  no CSP violations. Tighten with per-request nonces later.

> To keep `img-src` tight (no external hosts), the admin uses Payload's built-in
> avatar (`admin.avatar: 'default'`) instead of Gravatar.

## Container hardening ✅ (M4)

- App container runs **non-root** as `USER node` (uid 1000); the media volume is
  node-owned and writable.
- `output: 'standalone'` **deferred** — it omits the Payload CLI our entrypoint
  needs for `payload migrate` (see [ROADMAP.md](ROADMAP.md)).
- TODO: pin base image digests; keep `postgres`/`nginx`/`node` patched.

## Input & access control

- Enforce Payload `access` rules per collection (public sees published only).
- Validate inputs on any custom route.
- Rate-limit admin/login and any write endpoints at nginx once admin is live.

## Data & privacy

- Contact email(s) become a CMS setting — reduces scraping of hard-coded strings
  and centralizes them.
- Regular Postgres backups (see [DATABASE.md](DATABASE.md)); protect backup files.

## Production reality (deployed)

Headers are set in the droplet's shared **`~/app/nginx/default.conf`**, inside the
`yvnalvworks.com / www` server block only — the n8n and accountrack blocks are
untouched (accountrack ships its own stricter CSP). The repo's `nginx/prod-*.conf`
are **not** used in production. HSTS deliberately omits `includeSubDomains` so it
doesn't impose policy on sibling subdomains.

Verified live: all six headers present; **no CSP violations** in a browser on
home, projects, an article, and `/admin`; drafts 404 publicly.

Postgres is shared with the other apps and is **not** published to the host —
only nginx exposes 80/443.

## Checklist before CMS goes to prod

- [ ] **Set a strong `PAYLOAD_SECRET`** in `.env.prod` (`openssl rand -hex 32`) —
      the local default is a placeholder
- [ ] **Set strong `POSTGRES_PASSWORD`** in `.env.prod`
- [x] Postgres not published to host in prod — the dev host port lives in
      `docker-compose.override.yml` (auto-loaded only by bare `docker compose up`);
      prod uses explicit `-f` files that exclude it. **Always deploy with the
      `-f docker-compose.yml -f docker-compose.prod.yml` flags** so the override
      isn't loaded (Docker port publishing bypasses `ufw`).
- [ ] Admin behind HTTPS with secure cookies (verify after the droplet has TLS)
- [x] Security headers live (verify with a scanner once HTTPS is up)
- [x] App container runs as non-root (`USER node`)
- [x] Backup + restore tested; schedule the backup cron on the droplet
- [ ] Create the real admin user on the droplet's fresh DB via `/admin`
