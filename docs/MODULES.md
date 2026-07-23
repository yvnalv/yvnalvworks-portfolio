# Modules

Map of the codebase. Marked **(static → CMS)** where the module will be replaced
or fed by the CMS during migration.

## App routes — `src/app`

| Path | Responsibility | Migration |
| --- | --- | --- |
| `layout.tsx` | Root layout: Navbar, main, Footer, fonts, dark theme | keep |
| `page.tsx` | Home (Hero, Projects, Services, Articles sections) | static → CMS (M3) |
| `projects/page.tsx` | Projects listing | static → CMS (M1) |
| `projects/[slug]/page.tsx` | Detail; maps slug → `_content` component | **replace** with data-driven template (M1) |
| `projects/_content/*.tsx` | 8 hard-coded project bodies | **retire** (M1) |
| `articles/page.tsx` | Articles listing + filter | static → CMS (M1) |
| `articles/inventory-forecasting/page.tsx` | Only real article body | **replace** (M1) |
| `services/page.tsx` | Services index (cards + `servicesPage` copy) | ✅ CMS-driven (M2, copy M6) |
| `services/[slug]/page.tsx` | One template for all services | ✅ CMS-driven (M2) |
| `contact/page.tsx` | Contact (email, socials + `contactPage` copy) | ✅ CMS-driven (M3, copy M6) |
| `resume/page.tsx` + `resume/ResumeView.tsx` | Resume (server fetch + client view) | ✅ CMS-driven (M5) |

## Components — `src/components`

| Module | Responsibility |
| --- | --- |
| `layout/Navbar.tsx` | Top navigation |
| `layout/Footer.tsx` | Footer |
| `layout/Container.tsx` | Width/padding wrapper |
| `cards/ProjectCard.tsx` | Project card |
| `sections/Hero.tsx` | Home hero |
| `sections/Projects.tsx` | Home projects section |
| `sections/Services.tsx` + `sections/ServicesGrid.tsx` | Home services teaser (server fetch + client grid), reads the `services` collection |
| `sections/Articles.tsx` | Home articles section |

## Reusable CMS foundation (added M1)

| Module | Responsibility |
| --- | --- |
| `src/payload.config.ts` | Collections, Postgres adapter, migrations dir, serverURL |
| `src/collections/*` | `Projects`, `Articles`, `Media`, `Users` |
| `src/fields/*` | Shared field builders: `slugField`, `tagsField`, `seoField` |
| `src/blocks/*` | Section library (`contentBlocks`) + `CodeBlock`; reused by services in M2 |
| `src/access/publishedOnly.ts` | Public reads see published only; admins see all |
| `src/lib/editor.ts` | `longFormEditor()` (articles), `proseEditor()` (blocks) |
| `src/lib/content.ts` | `getPublished`, `getBySlug`, `getPublishedSlugs` |
| `src/lib/metadata.ts` | `buildMetadata()` — SEO/OG with per-doc overrides |
| `src/lib/projects.ts` | `toCardItem()`, `getFeaturedProjects()` |
| `src/components/RichText.tsx` | Renders any rich-text field with site typography |
| `src/components/blocks/RenderBlocks.tsx` | Renders ordered section blocks |
| `src/components/blocks/Showcase.tsx` | Client carousel |
| `src/seed/*` | One-time import of the original hard-coded content |
| `src/globals/SiteSettings.ts` | `site-settings` global (contact email, socials, hero) — M3 |
| `src/lib/settings.ts` | `getSiteSettings` (cached, with fallbacks) + `buildMailto` — M3 |

`src/data/*` was **deleted** in M1 — content now lives in the CMS.

## Styles — `src/styles`

| Module | Notes |
| --- | --- |
| `global.css` / `tailwind.css` | Tailwind entry. Move repeated color literals (`#c1ff72`, `#232325`) to theme tokens — see [CODING_STANDARDS.md](CODING_STANDARDS.md). |

## New modules (to be added)

| Module | Purpose | Phase |
| --- | --- | --- |
| `payload.config.ts` | Payload collections/globals config | M0 |
| `src/app/(payload)/admin/*` | Payload admin route group | M0 |
| `src/collections/*` | Collection definitions | M1+ |
| `scripts/seed.ts` | One-time content import | M1 |

## App structure (route groups)

Payload requires the admin to own its own `<html>`/`<body>`, so there is **no
root `src/app/layout.tsx`**. Both groups are siblings:

```
src/app/
├── (frontend)/     public site — layout.tsx owns <html>/<body>, Navbar, Footer, globals.css
│   ├── page.tsx  projects/  articles/  services/  contact/  resume/
├── (payload)/      Payload admin + REST/GraphQL — RootLayout owns its own <html>/<body>
│   ├── admin/[[...segments]]/   admin/importMap.js   api/[...slug]/
└── favicon.ico
```

Adding a root layout back would nest a document inside a document and crash the
admin with a hydration error. `admin/importMap.js` is **generated** — re-run
`npm run generate:importmap` whenever editor features, blocks or custom admin
components change.
