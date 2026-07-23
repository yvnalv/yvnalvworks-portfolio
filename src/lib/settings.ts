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
  contactPage: {
    intro: string;
    primaryNote: string;
    mailtoSubject: string;
    mailtoBody: string;
    include: string[];
    includeNote: string;
    channels: { linkedin: string; github: string; instagram: string };
    availability: string;
  };
  servicesPage: {
    intro: string;
    mailtoSubject: string;
    mailtoBody: string;
    howItWorks: { title: string; desc: string }[];
    prepareIntro: string;
    prepareItems: string[];
  };
};

export const SETTINGS_DEFAULTS: ResolvedSettings = {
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
  contactPage: {
    intro:
      "If you’re working on a data, AI, computer vision, or software project and need a reliable technical partner, feel free to reach out. I work best with clear problems and practical goals.",
    primaryNote:
      "The best way to contact me is by email. This allows me to understand your context properly and respond with useful feedback.",
    mailtoSubject: "Project Inquiry",
    mailtoBody:
      "Hi Yovan,\n\n" +
      "I’d like to discuss a potential project.\n\n" +
      "Brief description of the problem:\n" +
      "Type of service needed (Data, AI, CV, Software, Consulting):\n" +
      "Current data or system (if any):\n" +
      "Expected outcome:\n" +
      "Timeline:\n\n" +
      "Best regards,",
    include: [
      "Short description of the problem you want to solve",
      "Type of service you are looking for",
      "Any existing data, system, or workflow",
      "Expected output (dashboard, API, model, automation, etc.)",
      "Timeline or deadline, if any",
    ],
    includeNote:
      "Even rough or incomplete information is fine. Clarity improves after the first discussion.",
    channels: {
      linkedin: "Professional background, experience, and project discussions.",
      github: "Code samples, experiments, and technical projects.",
      instagram: "Behind-the-scenes work, experiments, and project insights.",
    },
    availability:
      "I typically respond within 1–2 business days. For well-scoped inquiries, I can usually provide an initial direction or next steps in the first reply.",
  },
  servicesPage: {
    intro:
      "I help teams turn ideas into working systems, from data and AI to production-ready software. Pick a service below to see the full process, deliverables, and real projects.",
    mailtoSubject: "Consultation Request - Services",
    mailtoBody:
      "Hi Yovan,\n\n" +
      "I’d like to discuss a project.\n\n" +
      "Service I’m interested in:\n" +
      "Problem to solve:\n" +
      "Timeline:\n" +
      "Any links or sample data:\n\n" +
      "Thanks!",
    howItWorks: [
      {
        title: "1) Scope and success criteria",
        desc: "Clarify the goal, users, constraints, and what success looks like.",
      },
      {
        title: "2) Feasibility and plan",
        desc: "Review available data or systems, identify risks, and propose a practical approach.",
      },
      {
        title: "3) Build and iterate",
        desc: "Deliver an MVP quickly, then improve based on feedback and real usage.",
      },
      {
        title: "4) Deploy and hand over",
        desc: "Deployment guide, documentation, and a clean handover so it is maintainable.",
      },
    ],
    prepareIntro:
      "If you want faster progress, send these in your first email. Even a rough outline is fine.",
    prepareItems: [
      "Problem statement and who the users are",
      "Any sample data, screenshots, or current workflow",
      "Constraints (timeline, device, environment, privacy)",
      "Expected output (dashboard, API, automation, report)",
      "Definition of success (accuracy, latency, cost, adoption)",
    ],
  },
};

const uploadUrl = (m: unknown, fallback: string): string => {
  const media = m as Media | number | null | undefined;
  return media && typeof media !== "number" && media.url ? media.url : fallback;
};

const FALLBACK = SETTINGS_DEFAULTS;

/** Map an array of `{ text }` rows to a plain string[], falling back if empty. */
const lines = (
  rows: { text: string }[] | null | undefined,
  fallback: string[],
): string[] => (rows && rows.length > 0 ? rows.map((r) => r.text) : fallback);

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
    contactPage: {
      intro: s?.contactPage?.intro || FALLBACK.contactPage.intro,
      primaryNote: s?.contactPage?.primaryNote || FALLBACK.contactPage.primaryNote,
      mailtoSubject: s?.contactPage?.mailtoSubject || FALLBACK.contactPage.mailtoSubject,
      mailtoBody: s?.contactPage?.mailtoBody || FALLBACK.contactPage.mailtoBody,
      include: lines(s?.contactPage?.include, FALLBACK.contactPage.include),
      includeNote: s?.contactPage?.includeNote || FALLBACK.contactPage.includeNote,
      channels: {
        linkedin: s?.contactPage?.channels?.linkedin || FALLBACK.contactPage.channels.linkedin,
        github: s?.contactPage?.channels?.github || FALLBACK.contactPage.channels.github,
        instagram: s?.contactPage?.channels?.instagram || FALLBACK.contactPage.channels.instagram,
      },
      availability: s?.contactPage?.availability || FALLBACK.contactPage.availability,
    },
    servicesPage: {
      intro: s?.servicesPage?.intro || FALLBACK.servicesPage.intro,
      mailtoSubject: s?.servicesPage?.mailtoSubject || FALLBACK.servicesPage.mailtoSubject,
      mailtoBody: s?.servicesPage?.mailtoBody || FALLBACK.servicesPage.mailtoBody,
      howItWorks:
        s?.servicesPage?.howItWorks && s.servicesPage.howItWorks.length > 0
          ? s.servicesPage.howItWorks.map((h) => ({ title: h.title, desc: h.desc }))
          : FALLBACK.servicesPage.howItWorks,
      prepareIntro: s?.servicesPage?.prepareIntro || FALLBACK.servicesPage.prepareIntro,
      prepareItems: lines(s?.servicesPage?.prepareItems, FALLBACK.servicesPage.prepareItems),
    },
  };
});

/** Build a mailto: link using the configured contact email. */
export const buildMailto = (email: string, subject?: string, body?: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject ?? "")}&body=${encodeURIComponent(
    body ?? "",
  )}`;
