# API Spec

Most data access is **in-process** via Payload's Local API from server
components — there is no public custom API surface to design in Phase 1. This
doc records how we consume Payload and any custom routes we add.

## Payload-provided APIs

Payload auto-generates, mounted under the Next app:

- **Local API** (in-process, preferred for SSR): `payload.find({ collection })`,
  `payload.findByID`, etc. Used by public server components. No HTTP hop.
- **REST API**: `/api/{collection}` — used by the admin UI; can be used by
  external clients if ever needed.
- **GraphQL** (optional): `/api/graphql` — enable only if needed.
- **Admin UI**: `/admin`.

## Access rules

- Public reads: only `status == published` documents are exposed to
  unauthenticated requests. Enforce via Payload `access.read` on each collection.
- Writes/admin: authenticated admin only.
- REST/GraphQL for collections should not leak drafts or private fields to
  anonymous callers — verify access control per collection.

## Public consumption pattern (SSR)

```ts
// server component
const payload = await getPayload({ config })
const { docs } = await payload.find({
  collection: 'projects',
  where: { status: { equals: 'published' } },
  sort: 'order',
})
```

## Custom routes (as needed)

| Route | Method | Purpose | Status |
| --- | --- | --- | --- |
| `/api/revalidate` | POST | On-publish ISR revalidation hook | planned (M4) |
| `/sitemap.xml` | GET | Generated from collections | planned (M1, see [SEO.md](SEO.md)) |
| `/robots.txt` | GET | | planned |

## Conventions

- Prefer Local API in server components; avoid fetching your own REST endpoint
  from the same server.
- Validate and type all inputs on any custom route.
- Return errors per [ERROR_HANDLING.md](ERROR_HANDLING.md).
