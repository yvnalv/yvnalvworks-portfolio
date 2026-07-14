# Glossary

| Term | Meaning |
| --- | --- |
| **Payload** | Payload CMS 3 — the headless CMS embedded in the Next.js app, providing `/admin`, collections, and APIs. |
| **Collection** | A Payload content type (e.g. `projects`, `articles`, `services`, `media`). Maps to DB table(s). |
| **Global** | A Payload single-instance config object (e.g. `site-settings`) — not a list. |
| **Local API** | Payload's in-process data API used by server components (no HTTP hop). |
| **Draft / Published** | Content `status` controlling public visibility. |
| **ISR** | Incremental Static Regeneration — Next serves static pages, revalidated on publish. |
| **Slug** | URL-safe identifier for a content item (e.g. `sparesync`). Must stay stable for SEO. |
| **Droplet** | The DigitalOcean VPS hosting the Docker stack. |
| **certbot / Let's Encrypt** | TLS certificate issuance and auto-renewal. |
| **ADR** | Architecture Decision Record — a dated doc capturing one significant decision. |
| **`_content`** | Legacy folder of hard-coded per-project React components (being retired in M1). |
