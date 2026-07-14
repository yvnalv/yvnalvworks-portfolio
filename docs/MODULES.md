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
| `services/page.tsx` | Services index | static → CMS (M2) |
| `services/*/page.tsx` (9) | Duplicated service pages | **replace** with one template (M2) |
| `contact/page.tsx` | Contact + hard-coded email | static → CMS setting (M3) |
| `resume/page.tsx` | Resume | keep / CMS link (M3) |

## Components — `src/components`

| Module | Responsibility |
| --- | --- |
| `layout/Navbar.tsx` | Top navigation |
| `layout/Footer.tsx` | Footer |
| `layout/Container.tsx` | Width/padding wrapper |
| `cards/ProjectCard.tsx` | Project card |
| `sections/Hero.tsx` | Home hero |
| `sections/Projects.tsx` | Home projects section |
| `sections/Services.tsx` | Home services section |
| `sections/Articles.tsx` | Home articles section |

## Data — `src/data` (static → CMS)

| Module | Migration |
| --- | --- |
| `projects.ts` | → `projects` collection (M1), then delete |
| `articles.ts` | → `articles` collection (M1), then delete |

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
