# Content Model

Payload collections and globals that back the site. This is the single source
of truth for content shape. Field names are proposals — refine as we build M1.

## Collection: `projects`

Replaces `src/data/projects.ts` + `src/app/projects/_content/*`.

| Field | Type | Notes |
| --- | --- | --- |
| `title` | text (required) | |
| `slug` | text (required, unique) | URL segment; auto from title, editable |
| `description` | textarea (required) | short summary for cards + meta description |
| `tags` | array of text | e.g. "Computer Vision", "IoT" |
| `icon` | text/select | Bootstrap icon name (keep current approach or move to media) |
| `coverImage` | upload → `media` (required) | card + hero image |
| `status` | select: draft \| published | controls visibility |
| **Body sections** | | rich detail page (replaces `_content` components) |
| `background` | richText | |
| `problems` | richText / array | |
| `approach` | richText | |
| `features` | array of text | "Methodology & Key Features" |
| `results` | richText | |
| `benefits` | array of text | |
| `screenshots` | array of upload → `media` | powers the carousel |
| `order` | number | manual ordering on the grid |

## Collection: `articles`

Replaces `src/data/articles.ts` + `src/app/articles/*`.

| Field | Type | Notes |
| --- | --- | --- |
| `title` | text (required) | |
| `slug` | text (required, unique) | |
| `description` | textarea (required) | card + meta |
| `tags` | array of text | powers filter chips |
| `coverImage` | upload → `media` | |
| `body` | richText (required) | full article — **every article must have a body** (fixes current 404s) |
| `status` | select: draft \| published | |
| `publishedAt` | date | for ordering/display |

## Collection: `services`

Replaces the 9 `src/app/services/*/page.tsx` files with one template.

| Field | Type | Notes |
| --- | --- | --- |
| `title` | text (required) | e.g. "AI Systems & Model Deployment" |
| `slug` | text (required, unique) | |
| `intro` | richText | hero paragraph |
| `tags` | array of text | |
| `outcomes` | array of text | |
| `useCases` | array of { title, desc } | |
| `process` | array of text | "How I work" steps |
| `deliverables` | array of text | "What you get" |
| `featuredProjects` | relationship → `projects` (hasMany) | replaces hard-coded `featuredSlugs` |
| `ctaPrepare` | array of text | "What to prepare" |
| `order` | number | |

## Collection: `media`

Payload upload collection. Handles image files (cover images, screenshots).
Consider replacing `next/image` `unoptimized` with proper sizes here.

| Field | Type | Notes |
| --- | --- | --- |
| `alt` | text (required) | accessibility + SEO |
| (file) | upload | Payload-managed |

## Global: `site-settings`

Single source of truth for site-wide values currently hard-coded/inconsistent.

| Field | Type | Notes |
| --- | --- | --- |
| `contactEmail` | email (required) | **consolidates** `yvnalv@` / `yvnalvworks@` |
| `socials` | group | LinkedIn, GitHub, Instagram URLs |
| `heroHeadline` | text | home hero |
| `heroSubtext` | textarea | |
| `resumeFile` | upload → `media` | CV PDF |
| `metaDefaults` | group | default title/description/OG image |

## Draft/publish

Use Payload's `status` (draft/published) with `versions.drafts`. Public queries
filter `status == published`. Admin previews can show drafts.

## Migration notes

- Seed script imports current `projects.ts` / `articles.ts` values and the prose
  currently living in `_content/*.tsx` into the DB (one-time).
- Preserve existing slugs exactly to keep URLs and SEO stable.
- Keep the `icon` string approach initially to minimize churn; revisit later.
