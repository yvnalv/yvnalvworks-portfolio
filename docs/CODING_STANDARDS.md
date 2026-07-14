# Coding Standards

## Language & framework

- TypeScript everywhere; avoid `any`. Type props and Payload documents.
- Next.js App Router. Prefer **server components**; add `"use client"` only when
  interactivity (state/effects/handlers) is needed — as in the carousel/filters.
- React 19, Tailwind 4.

## Styling

- **No raw color literals in components.** Move `#c1ff72` (accent) and `#232325`
  (surface) into Tailwind theme tokens (e.g. `brand`, `surface`) and use utility
  classes. Today these are scattered across every file — consolidate during
  migration.
- Keep spacing/typography consistent via Tailwind scale, not ad-hoc values.

## Structure & DRY

- One template per content type, fed by data — do **not** duplicate page layouts
  (the 9 service pages are the anti-pattern we're removing).
- Extract shared helpers (e.g. the repeated `mailto` subject/body builders) into
  a single utility.
- Co-locate collection definitions under `src/collections`.

## Naming & imports

- Fix spacing issues like `import Footer from"../.."` (space after `from`).
- Use the `@/` alias consistently (mixed relative/alias imports today).
- Components `PascalCase`, files match the component name.

## React specifics

- Avoid `key={index}` for list items where a stable id/slug exists.
- Keep server/client boundaries explicit.

## Tooling

- ESLint (`eslint-config-next`) must pass — `npm run lint`.
- **Add Prettier** for consistent formatting (not yet configured).
- Consider a pre-commit hook / CI to enforce lint + format + typecheck.

## Commits

- Imperative, scoped messages (see [CONTRIBUTING.md](CONTRIBUTING.md)).

## Comments & docs

- Match surrounding style; explain "why", not "what".
- Update the relevant `docs/*` when behavior/architecture changes.
