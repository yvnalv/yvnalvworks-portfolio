import { getPayload } from "payload";
import configPromise from "@payload-config";
import type { CollectionSlug } from "payload";

/** Shared Payload instance for server components (in-process Local API). */
export const getPayloadClient = async () => getPayload({ config: configPromise });

/**
 * Generic content queries used by every public content type (projects,
 * articles, and later services). They always scope to published documents so
 * drafts never leak to the public site.
 */

export async function getPublished<T = unknown>(
  collection: CollectionSlug,
  options: { sort?: string; limit?: number; depth?: number } = {},
): Promise<T[]> {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection,
    where: { _status: { equals: "published" } },
    sort: options.sort,
    limit: options.limit ?? 100,
    depth: options.depth ?? 1,
    overrideAccess: false,
  });
  return docs as T[];
}

export async function getBySlug<T = unknown>(
  collection: CollectionSlug,
  slug: string,
  options: { depth?: number } = {},
): Promise<T | null> {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection,
    where: {
      and: [{ slug: { equals: slug } }, { _status: { equals: "published" } }],
    },
    limit: 1,
    depth: options.depth ?? 2,
    overrideAccess: false,
  });
  return (docs[0] as T) ?? null;
}

/** Published slugs for `generateStaticParams`. */
export async function getPublishedSlugs(collection: CollectionSlug): Promise<string[]> {
  const docs = await getPublished<{ slug?: string | null }>(collection, { depth: 0 });
  return docs.map((d) => d.slug).filter((s): s is string => typeof s === "string");
}
