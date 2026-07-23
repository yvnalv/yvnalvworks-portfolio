# Content Model

Payload collections that back the site. This is the source of truth for content
shape. Implemented in M1 for `projects` and `articles`.

## Design principle

Two different content types need two different authoring models:

- **Projects are structured.** Case studies follow a narrative, and the template
  owns the design. The body is an **ordered list of section blocks**, so a
  project can add an Architecture diagram or a Challenges section without
  free-form HTML and without the pages drifting apart visually.
- **Articles are free-form.** Long-form writing (Medium-style): one rich-text
  canvas, no fixed sections.

Everything shared between them (slug, tags, SEO, draft/publish, the rich-text
editor and its renderer) lives in reusable modules — see [MODULES.md](MODULES.md).

## The block library — `src/blocks`

Reusable page sections (`contentBlocks`). Used by `projects` today; `services`
will reuse them in M2.

| Block | Fields | Renders as |
| --- | --- | --- |
| `prose` | heading?, body (rich text) | Titled paragraphs |
| `bulletList` | heading?, style (bulleted/numbered), items[{ lead?, text }] | Titled list; `lead` is bolded |
| `callout` | heading?, body (rich text) | Bordered panel (e.g. "Key Contributions") |
| `diagram` | heading?, content (code) | Monospace `<pre>` panel (ASCII architecture) |
| `showcase` | heading?, images[], note? | Screenshot carousel (client component) |

Rendered by `src/components/blocks/RenderBlocks.tsx` — **all section styling
lives there, never in the content**.

## Collection: `projects`

| Field | Type | Notes |
| --- | --- | --- |
| `title` | text (required) | Detail page `<h1>` |
| `cardTitle` | text | Shorter title for the grid; falls back to `title` |
| `description` | textarea (required) | Cards + meta description |
| `coverImage` | upload → `media` | Card image + hero |
| `tags` | array of { tag } | Chips |
| `sections` | **blocks** (`contentBlocks`) | The page body, in order |
| `seo` | group | Optional overrides (see below) |
| `slug` | text (required, unique) | URL — **must stay stable** |
| `icon` | text (sidebar) | React Bootstrap icon name |
| `order` | number (sidebar) | Grid ordering (lower first) |

## Collection: `articles`

| Field | Type | Notes |
| --- | --- | --- |
| `title` | text (required) | |
| `description` | textarea (required) | Cards + meta description |
| `coverImage` | upload → `media` | |
| `content` | **richText** (required) | The Medium-style canvas |
| `tags` | array of { tag } | Powers search/filter chips |
| `seo` | group | Optional overrides |
| `slug` | text (required, unique) | |
| `publishedAt` | date (sidebar) | Ordering; auto-stamped on first publish |

## Collection: `services` (M2)

Every service page shares the **same** layout, so — unlike projects — services
use **fixed fields**, not blocks. One template renders all 9.

| Field | Type | Notes |
| --- | --- | --- |
| `title` | text (required) | |
| `summary` | textarea (required) | Grid card line + meta description |
| `intro` | textarea (required) | Hero paragraph |
| `tags` | array of { tag } | |
| `outcomes` | array of { text } | "Outcomes" bullet list |
| `useCases` | array of { title, description } | "Common use cases" cards |
| `process` | array of { text } | "How I work" ordered steps |
| `deliverables` | array of { text } | "What you get"; first 3 also shown on the index card |
| `featuredProjects` | **relationship → `projects`** (hasMany) | Replaces the old hard-coded `featuredSlugs` |
| `projectsHeading` | text | "Featured Projects" or "Related Projects" |
| `cta` | group: heading, body, prepare[] | The "Ready to…?" box |
| `inquirySubject` / `inquiryBody` | text / textarea | Prefills the contact `mailto:` (per-service prompts) |
| `seo` | group | Optional overrides |
| `slug` | text (required, unique) | URL — unchanged from before |
| `heroCtaLabel` | text (sidebar) | e.g. "Discuss a project" / "Discuss a session" |
| `icon` | text (sidebar) | React Bootstrap icon for the index card |
| `order` | number (sidebar) | Index ordering |

> The contact **email address** is still hard-coded (`TODO(M3)`); only the
> subject/body are in the CMS. The index page's "How projects typically run" and
> "What to prepare" blurbs are site-level copy kept in the template (candidates
> for the M3 `site-settings` global).

## Collection: `media`

Payload upload collection. `alt` is required. Files live in `public/media`
(served at `/api/media/file/<filename>`) and persist on a Docker volume.

> Payload auto-suffixes colliding filenames (`cover.png`, `cover-1.png`, …).
> Never deduplicate uploads by filename — every project's cover is named
> `cover.png`.

## Shared fields — `src/fields`

- `slugField(source)` — unique, indexed, auto-derived from the title when blank.
- `tagsField()` — array of `{ tag }`.
- `seoField()` — `metaTitle`, `metaDescription`, `ogImage`; blank falls back to
  the document's title/description/cover (see `src/lib/metadata.ts`).

## Editors — `src/lib/editor.ts`

- `longFormEditor()` — articles. Headings h2–h4, quotes, alignment, inline
  images with captions, horizontal rules, code blocks, fixed + inline toolbars.
- `proseEditor()` — prose/callout blocks. Formatting only (h3/h4, quotes, lists)
  so the template keeps control of the page design.

## Draft / publish

Both collections use `versions: { drafts: true }`. Public reads are restricted
by `src/access/publishedOnly.ts`: anonymous requests only ever see
`_status = published`; logged-in admins see everything. Verified — draft
articles return 404 publicly.

## Global: `site-settings` (M3)

Single source of truth for site-wide values, editable at `/admin`. Read via
`src/lib/settings.ts` (`getSiteSettings`, request-cached), which falls back to
the previous hard-coded values so pages always render.

| Field | Type | Notes |
| --- | --- | --- |
| `contactEmail` | email (required) | Every "Email me" / `mailto:` link. Consolidated the two addresses to `yvnalvworks@gmail.com` |
| `socials` | group: github, linkedin, instagram | Used by Hero, Footer, Contact (also fixed the Footer's dead placeholder links) |
| `hero.name` / `hero.headline` / `hero.intro` | text / text / textarea | Home hero. `headline` splits on newline for the line break |
| `hero.profileImage` | upload → `media` | Falls back to `/profile2.png` |
| `hero.resume` | upload → `media` | "Download Resume". Falls back to the bundled CV PDF |
| `contactPage` | group | `/contact` microcopy: intro, primaryNote, mailto subject/body, `include[]`, includeNote, `channels` (linkedin/github/instagram blurbs), availability |
| `servicesPage` | group | `/services` site-level copy: intro, mailto subject/body, `howItWorks[]` (title+desc), prepareIntro, `prepareItems[]` |

Consumers: `Hero`, `Footer`, `contact` (email, socials + `contactPage` copy),
`services` (index cards, detail + `servicesPage` copy), `articles`, `resume`
(email + socials), and the home `Services` teaser (top 5 by `order`, read from
the `services` collection). Because the Footer is in the layout, the whole
`(frontend)` segment is `force-dynamic`.

## Global: `resume` (M5)

Content of the `/resume` page, editable at `/admin`. Read via `src/lib/resume.ts`
(`getResume`, request-cached), which falls back to the previous hard-coded values
so the page always renders. Contact email and GitHub/LinkedIn are intentionally
NOT duplicated here — the page reads those from `site-settings`; only resume-only
contact bits (`location`, `website`) live on this global.

| Field | Type | Notes |
| --- | --- | --- |
| `contact` | group: location, website | The two contact lines not covered by `site-settings` |
| `skills` / `tools` / `languages` / `awards` | array of `{ text }` | The sidebar lists |
| `summary` | textarea | Summary paragraph |
| `experience` | array: title, time, `bullets[]` | Professional experience |
| `education` | array: degree, institution, note | Education entries |
| `skillProficiency` | array: name, level (0–100) | The animated skill bars |
| `certificates` | array: title, issuedBy, year, description | Certificate cards |

The page is a server component (`page.tsx`) that fetches `getResume()` +
`getSiteSettings()` and passes plain props to a client `ResumeView.tsx` (which
keeps the framer-motion animations).

No hard-coded page content remains. What stays in code is layout chrome only:
the navbar links, footer structure, and section eyebrow/heading labels
(e.g. "What I Offer", "Featured Projects").
