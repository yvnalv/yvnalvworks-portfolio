# ADR-0002: Model project case-study bodies as ordered section blocks

- **Status:** Accepted
- **Date:** 2026-07-15
- **Deciders:** yvnalv (owner)

## Context

M1 planned to model project pages with a fixed set of structured fields
(`background`, `problems`, `approach`, `features`, `results`, `benefits`) on the
assumption that all 8 case studies shared one narrative.

Reading the original `_content/*.tsx` files disproved that:

- 5 of 8 (sparesync, volto, trashr, car-price-prediction, price-tracker) fit the
  fixed spine.
- 3 of 8 do not:
  - **genome-visualization** — extra `Architecture` (ASCII diagram) and
    `Challenges` sections, a "Deliverables" panel, and `Impact` instead of
    `Benefits`.
  - **prodigy** — `Architecture` diagram, a "Key Contributions" panel, `Impact`.
  - **vialvision** — `Architecture` diagram, "Key Design Principles" panel, no
    `Features` section, and a section titled "Results (Ongoing)".

A fixed schema would have silently reordered or dropped content on 3 of 8 pages,
violating the migration's no-content-loss requirement.

Articles are a separate case: they are free-form long-form writing and get a
single rich-text field instead (Medium-style).

## Decision

Model the project body as an **ordered `blocks` field** drawn from a shared
block library: `prose`, `bulletList`, `callout`, `diagram`, `showcase`.

## Options considered

1. **Ordered section blocks** — *chosen.* Preserves all 8 pages exactly, allows
   per-project narrative, keeps styling in the template, and the same library is
   reusable for `services` in M2.
2. **Fixed fields, adapt the outliers** — simplest admin UI and strongest
   consistency, but changes 3 existing pages (Architecture loses its section,
   "Impact" renamed).
3. **Fixed spine + appended extra sections** — keeps the common case simple, but
   extras render after the fixed fields, so Architecture/Challenges would jump to
   the bottom of those 3 pages.

## Consequences

- Positive: no content lost; each project keeps its exact section order; design
  stays in `RenderBlocks.tsx`; the block library is reused by services (M2).
- Negative / trade-offs: authoring a project means adding blocks rather than
  filling a fixed form — slightly more clicking, and consistency is now a
  convention rather than enforced by the schema.
- Follow-ups: reuse `contentBlocks` for the `services` collection in M2.

## References

- [CONTENT_MODEL.md](../CONTENT_MODEL.md), [ROADMAP.md](../ROADMAP.md)
