import type { MetadataRoute } from "next";

// Read at request time so the sitemap URL uses the real deployed origin.
export const dynamic = "force-dynamic";

const baseUrl = (
  process.env.NEXT_PUBLIC_SERVER_URL || "https://www.yvnalvworks.com"
).replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Keep the CMS admin and API out of search results.
      disallow: ["/admin", "/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
