# SEO

The site relies on SEO for discovery; the migration must **not regress** it.

## Current state

- `generateMetadata` on project detail pages produces title/description/OpenGraph/
  Twitter cards from `src/data/projects.ts` — this pattern is good and should be
  preserved, sourcing from the CMS instead.
- Root `layout.tsx` sets a default title/description.
- No sitemap.xml or robots.txt yet.

## Requirements during migration

- **Preserve all existing URLs and slugs exactly** (projects, articles, services).
  Slug changes require redirects.
- Keep `generateMetadata` per detail page, reading from CMS fields
  (`title`, `description`, `coverImage`).
- Every article/project/service must have a meta description and OG image.

## Done

- **`sitemap.xml`** (`src/app/sitemap.ts`) — generated from published projects,
  articles and services plus the static pages; drafts excluded. Host from
  `NEXT_PUBLIC_SERVER_URL`.
- **`robots.txt`** (`src/app/robots.ts`) — allows crawl, points to the sitemap,
  and **disallows `/admin` and `/api/`**.
- `generateMetadata` sources from the CMS with per-doc SEO overrides
  (`src/lib/metadata.ts`); `metadataBase` set so OG image URLs are absolute.

## Still to add (optional)

- `metaDefaults` on the `site-settings` global for fallback title/OG image.
- Canonical URLs.
- Structured data (JSON-LD) for articles/projects.

## Rendering

- Public pages should be **static/ISR** so crawlers get fast, complete HTML.
- Do not gate content behind client-side fetches.

## Checklist

- [ ] All migrated pages keep their original URL
- [ ] `generateMetadata` sources from CMS
- [ ] sitemap.xml + robots.txt live, `/admin` disallowed
- [ ] OG image present for every content item
- [ ] Verify with a crawl / Lighthouse after each phase
