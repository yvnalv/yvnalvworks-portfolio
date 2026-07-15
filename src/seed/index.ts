import path from "path";
import fs from "fs";
import { getPayload } from "payload";
import config from "@payload-config";

import { richText, para, bullets, numbers } from "./lexical";
import { projectSeed } from "./projects";
import { articleSeed } from "./articles";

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
