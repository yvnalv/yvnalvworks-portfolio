import type { Metadata } from "next";
import type { Media } from "@/payload-types";

type SeoOverrides = {
  metaTitle?: string | null;
  metaDescription?: string | null;
  ogImage?: (number | null) | Media;
} | null;

const urlOf = (m?: (number | null) | Media): string | undefined =>
  m && typeof m !== "number" && m.url ? m.url : undefined;

/**
 * Builds Next metadata for a CMS document, preferring per-document SEO
 * overrides and falling back to the document's own title/description/cover.
 * Shared by every content type so SEO behaves identically everywhere.
 */
export function buildMetadata({
  title,
  description,
  image,
  seo,
}: {
  title: string;
  description?: string | null;
  image?: (number | null) | Media;
  seo?: SeoOverrides;
}): Metadata {
  const metaTitle = seo?.metaTitle || title;
  const metaDescription = seo?.metaDescription || description || undefined;
  const ogUrl = urlOf(seo?.ogImage) ?? urlOf(image);

  return {
    title: metaTitle,
    description: metaDescription,
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      ...(ogUrl
        ? { images: [{ url: ogUrl, width: 1200, height: 630, alt: metaTitle }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      ...(ogUrl ? { images: [ogUrl] } : {}),
    },
  };
}
