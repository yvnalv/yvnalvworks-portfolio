# Contributing

Solo project, but conventions keep history clean and the docs trustworthy.

## Branching

- `main` is deployable.
- Work on short-lived feature branches: `feat/cms-projects`, `fix/article-404`,
  `docs/roadmap`, `chore/...`.

## Commits

- Imperative mood, scoped: `Add projects collection`, `Fix broken article links`.
- Small, focused commits. Reference the milestone/ADR where relevant.
- **Attribution:** the repo owner (yvnalv) is the sole contributor. Do **not**
  add co-author trailers or tool attribution (e.g. `Co-Authored-By`) to commits
  or PR descriptions, regardless of how the change was produced.

## Pull requests / merges

- Even solo, prefer a PR for anything non-trivial so lint/typecheck runs and the
  diff is reviewable.
- Before merging: `npm run lint` and `tsc --noEmit` pass.

## Docs discipline

- Behavior/architecture change → update the relevant `docs/*` in the same PR.
- Significant decision → add a line to [DECISIONS.md](DECISIONS.md); architectural
  decision → add an [ADR](adr/).
- Keep [STATUS.md](STATUS.md) current — update it when a milestone moves.

## Content vs. code

- After M1+, **content changes go through `/admin`, not the repo.** Do not
  re-introduce hard-coded content pages.

## Definition of done (per task)

- [ ] Lint + typecheck pass
- [ ] Relevant docs updated
- [ ] Manually verified against the checklist in [TESTING.md](TESTING.md)
- [ ] No existing URL broken (SEO)
