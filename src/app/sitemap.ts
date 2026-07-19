import type { MetadataRoute } from "next";
import { getPublished } from "@/lib/content";
import type { Project, Article, Service } from "@/payload-types";

// Reads published content from the CMS, so it must render per request (and the
// Docker image builds without a database).
export const dynamic = "force-dynamic";

const baseUrl = (
  process.env.NEXT_PUBLIC_SERVER_URL || "https://www.yvnalvworks.com"
).replace(/\/$/, "");

type Row = { slug?: string | null; updatedAt?: string | null };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles, services] = await Promise.all([
    getPublished<Project & Row>("projects", { depth: 0 }),
    getPublished<Article & Row>("articles", { depth: 0 }),
    getPublished<Service & Row>("services", { depth: 0 }),
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    "",
    "/projects",
    "/articles",
    "/services",
    "/contact",
    "/resume",
  ].map((path) => ({ url: `${baseUrl}${path}`, changeFrequency: "monthly" }));

  const entries = (
    collection: "projects" | "articles" | "services",
    rows: Row[],
  ): MetadataRoute.Sitemap =>
    rows
      .filter((r): r is Row & { slug: string } => typeof r.slug === "string")
      .map((r) => ({
        url: `${baseUrl}/${collection}/${r.slug}`,
        lastModified: r.updatedAt ? new Date(r.updatedAt) : undefined,
        changeFrequency: "monthly",
      }));

  return [
    ...staticPages,
    ...entries("projects", projects),
    ...entries("articles", articles),
    ...entries("services", services),
  ];
}
