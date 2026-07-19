import { cache } from "react";
import { getPayloadClient } from "@/lib/content";
import type { SiteSetting, Media } from "@/payload-types";

/**
 * Resolved, always-defined site settings for the frontend. Falls back to the
 * previous hard-coded values so pages render even before the global is filled.
 */
export type ResolvedSettings = {
  contactEmail: string;
  socials: { github?: string; linkedin?: string; instagram?: string };
  hero: {
    name: string;
    headline: string;
    intro: string;
    profileImage: string;
    resume: string;
  };
};

const FALLBACK: ResolvedSettings = {
  contactEmail: "yvnalvworks@gmail.com",
  socials: {
    github: "https://github.com/yvnalv",
    linkedin: "https://www.linkedin.com/in/yovan-alvianto/",
    instagram: "https://www.instagram.com/yvnalvworks",
  },
  hero: {
    name: "Yovan Alvianto",
    headline: "Data Scientist\nand Software Engineer.",
    intro:
      "I’m Yovan Alvianto, a data scientist and software engineer based in Indonesia. I really love working with data and help people to make the right data-driven decisions.",
    profileImage: "/profile2.png",
    resume: "/(CV) Yovan Alvianto - Software Engineer.pdf",
  },
};

const uploadUrl = (m: unknown, fallback: string): string => {
  const media = m as Media | number | null | undefined;
  return media && typeof media !== "number" && media.url ? media.url : fallback;
};

// Cached per request: Hero and Footer both read settings on the home page.
export const getSiteSettings = cache(async (): Promise<ResolvedSettings> => {
  const payload = await getPayloadClient();
  const s = (await payload.findGlobal({ slug: "site-settings" })) as SiteSetting;

  return {
    contactEmail: s?.contactEmail || FALLBACK.contactEmail,
    socials: {
      github: s?.socials?.github || FALLBACK.socials.github,
      linkedin: s?.socials?.linkedin || FALLBACK.socials.linkedin,
      instagram: s?.socials?.instagram || FALLBACK.socials.instagram,
    },
    hero: {
      name: s?.hero?.name || FALLBACK.hero.name,
      headline: s?.hero?.headline || FALLBACK.hero.headline,
      intro: s?.hero?.intro || FALLBACK.hero.intro,
      profileImage: uploadUrl(s?.hero?.profileImage, FALLBACK.hero.profileImage),
      resume: uploadUrl(s?.hero?.resume, FALLBACK.hero.resume),
    },
  };
});

/** Build a mailto: link using the configured contact email. */
export const buildMailto = (email: string, subject?: string, body?: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject ?? "")}&body=${encodeURIComponent(
    body ?? "",
  )}`;
