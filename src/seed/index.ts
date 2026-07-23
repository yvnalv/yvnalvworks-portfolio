import path from "path";
import fs from "fs";
import { getPayload } from "payload";
import config from "@payload-config";

import { richText, para, bullets, numbers } from "./lexical";
import { projectSeed } from "./projects";
import { articleSeed } from "./articles";
import { serviceSeed } from "./services";
import { RESUME_DEFAULTS } from "@/lib/resume";
import { SETTINGS_DEFAULTS } from "@/lib/settings";

/**
 * One-time migration of the original hard-coded content into the CMS.
 *
 * Run with:  npm run seed
 * Idempotent: existing documents with the same slug are skipped.
 */

export { richText, para, bullets, numbers };

const root = process.cwd();

async function main() {
  const payload = await getPayload({ config });

  // --- media ------------------------------------------------------------
  const mediaCache = new Map<string, number>();

  /** Upload a file from /public into the Media collection. Returns its id. */
  const upload = async (relPath: string, alt: string): Promise<number | null> => {
    if (mediaCache.has(relPath)) return mediaCache.get(relPath)!;

    const filePath = path.join(root, "public", relPath.replace(/^\//, ""));
    if (!fs.existsSync(filePath)) {
      payload.logger.warn(`  ! missing image, skipped: ${relPath}`);
      return null;
    }

    // Deduplicate by SOURCE PATH, never by filename: every project's cover is
    // named "cover.png", and several screenshots share names (dashboard.png),
    // so matching on filename would make projects share the wrong image.
    // Payload auto-suffixes colliding filenames on disk (cover-1.png, ...).
    const doc = await payload.create({
      collection: "media",
      data: { alt },
      filePath,
    });
    mediaCache.set(relPath, doc.id as number);
    payload.logger.info(`  + media: ${relPath} -> ${doc.filename}`);
    return doc.id as number;
  };

  // --- projects ---------------------------------------------------------
  payload.logger.info("Seeding projects...");
  for (const p of projectSeed) {
    const existing = await payload.find({
      collection: "projects",
      where: { slug: { equals: p.slug } },
      limit: 1,
    });
    if (existing.docs.length > 0) {
      payload.logger.info(`  = exists, skipped: ${p.slug}`);
      continue;
    }

    const coverImage = p.cover ? await upload(p.cover, `${p.cardTitle} cover`) : null;

    // Resolve screenshot uploads inside showcase blocks; drop missing files.
    const sections = [];
    for (const section of p.sections) {
      if (section.blockType === "showcase") {
        const images = [];
        for (const src of section.images) {
          const id = await upload(src, `${p.cardTitle} screenshot`);
          if (id) images.push({ image: id });
        }
        if (images.length === 0) {
          payload.logger.warn(`  ! showcase dropped (no images): ${p.slug}`);
          continue;
        }
        sections.push({ ...section, images });
      } else {
        sections.push(section);
      }
    }

    await payload.create({
      collection: "projects",
      data: {
        title: p.title,
        cardTitle: p.cardTitle,
        slug: p.slug,
        description: p.description,
        tags: p.tags.map((tag) => ({ tag })),
        icon: p.icon,
        order: p.order,
        coverImage,
        sections,
        _status: "published",
      } as never,
    });
    payload.logger.info(`  + project: ${p.slug}`);
  }

  // --- articles ---------------------------------------------------------
  payload.logger.info("Seeding articles...");
  for (const a of articleSeed) {
    const existing = await payload.find({
      collection: "articles",
      where: { slug: { equals: a.slug } },
      limit: 1,
    });
    if (existing.docs.length > 0) {
      payload.logger.info(`  = exists, skipped: ${a.slug}`);
      continue;
    }

    const coverImage = a.cover ? await upload(a.cover, a.title) : null;

    await payload.create({
      collection: "articles",
      data: {
        title: a.title,
        slug: a.slug,
        description: a.description,
        tags: a.tags.map((tag) => ({ tag })),
        coverImage,
        content: a.content,
        _status: a.status,
      } as never,
      draft: a.status === "draft",
    });
    payload.logger.info(`  + article: ${a.slug} (${a.status})`);
  }

  // --- services ---------------------------------------------------------
  // Map project slug -> id so `featuredProjects` can be stored as relations.
  const { docs: allProjects } = await payload.find({
    collection: "projects",
    limit: 100,
    depth: 0,
  });
  const projectIdBySlug = new Map<string, number>(
    allProjects.map((p) => [p.slug as string, p.id as number]),
  );

  payload.logger.info("Seeding services...");
  for (const s of serviceSeed) {
    const existing = await payload.find({
      collection: "services",
      where: { slug: { equals: s.slug } },
      limit: 1,
    });
    if (existing.docs.length > 0) {
      payload.logger.info(`  = exists, skipped: ${s.slug}`);
      continue;
    }

    const featuredProjects = s.featuredProjects
      .map((slug) => projectIdBySlug.get(slug))
      .filter((id): id is number => typeof id === "number");

    await payload.create({
      collection: "services",
      data: {
        title: s.title,
        slug: s.slug,
        summary: s.summary,
        intro: s.intro,
        tags: s.tags.map((tag) => ({ tag })),
        icon: s.icon,
        order: s.order,
        heroCtaLabel: s.heroCtaLabel,
        outcomes: s.outcomes.map((text) => ({ text })),
        useCases: s.useCases,
        process: s.process.map((text) => ({ text })),
        deliverables: s.deliverables.map((text) => ({ text })),
        featuredProjects,
        projectsHeading: s.projectsHeading,
        cta: {
          heading: s.cta.heading,
          body: s.cta.body,
          prepare: s.cta.prepare.map((text) => ({ text })),
        },
        inquirySubject: s.inquirySubject,
        inquiryBody: s.inquiryBody,
        _status: "published",
      } as never,
    });
    payload.logger.info(`  + service: ${s.slug} (${featuredProjects.length} projects)`);
  }

  // --- site settings (global) ------------------------------------------
  const cp = SETTINGS_DEFAULTS.contactPage;
  const sp = SETTINGS_DEFAULTS.servicesPage;
  // The Contact / Services page copy groups, in the shape Payload stores.
  const contactPageData = {
    intro: cp.intro,
    primaryNote: cp.primaryNote,
    mailtoSubject: cp.mailtoSubject,
    mailtoBody: cp.mailtoBody,
    include: cp.include.map((text) => ({ text })),
    includeNote: cp.includeNote,
    channels: cp.channels,
    availability: cp.availability,
  };
  const servicesPageData = {
    intro: sp.intro,
    mailtoSubject: sp.mailtoSubject,
    mailtoBody: sp.mailtoBody,
    howItWorks: sp.howItWorks,
    prepareIntro: sp.prepareIntro,
    prepareItems: sp.prepareItems.map((text) => ({ text })),
  };

  const settings = await payload.findGlobal({ slug: "site-settings" });
  if (settings?.contactEmail) {
    // Base settings exist (e.g. production). Backfill only the newer page-copy
    // groups if they were never set, without touching the rest.
    if (!settings?.contactPage?.intro && !settings?.servicesPage?.intro) {
      await payload.updateGlobal({
        slug: "site-settings",
        data: { contactPage: contactPageData, servicesPage: servicesPageData } as never,
      });
      payload.logger.info("  + site settings: page copy backfilled");
    } else {
      payload.logger.info("Site settings already set, skipped.");
    }
  } else {
    await payload.updateGlobal({
      slug: "site-settings",
      data: {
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
        },
        contactPage: contactPageData,
        servicesPage: servicesPageData,
      } as never,
    });
    payload.logger.info("  + site settings seeded");
  }

  // --- resume (global) --------------------------------------------------
  const resume = await payload.findGlobal({ slug: "resume" });
  if (resume?.summary) {
    payload.logger.info("Resume already set, skipped.");
  } else {
    const d = RESUME_DEFAULTS;
    await payload.updateGlobal({
      slug: "resume",
      data: {
        contact: d.contact,
        skills: d.skills.map((text) => ({ text })),
        tools: d.tools.map((text) => ({ text })),
        languages: d.languages.map((text) => ({ text })),
        awards: d.awards.map((text) => ({ text })),
        summary: d.summary,
        experience: d.experience.map((e) => ({
          title: e.title,
          time: e.time,
          bullets: e.bullets.map((text) => ({ text })),
        })),
        education: d.education,
        skillProficiency: d.skillProficiency,
        certificates: d.certificates,
      } as never,
    });
    payload.logger.info("  + resume seeded");
  }

  payload.logger.info("Seed complete.");
  process.exit(0);
}

// Top-level await: `payload run` exits once module evaluation settles, so a
// fire-and-forget main() would be cut off before it finishes.
try {
  await main();
} catch (err) {
  console.error(err);
  process.exit(1);
}
