import type { CollectionConfig } from "payload";

import { slugField } from "@/fields/slug";
import { tagsField } from "@/fields/tags";
import { seoField } from "@/fields/seo";
import { contentBlocks } from "@/blocks";
import { publishedOnly } from "@/access/publishedOnly";

/**
 * Case studies. The page body is an ordered list of section blocks, so each
 * project can tell its own story (some have Architecture diagrams or a
 * Challenges section) while the template still owns all styling.
 */
export const Projects: CollectionConfig = {
  slug: "projects",
  labels: { singular: "Project", plural: "Projects" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "order", "_status", "updatedAt"],
  },
  access: {
    read: publishedOnly,
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      admin: { description: "Heading on the detail page." },
    },
    {
      name: "cardTitle",
      type: "text",
      admin: {
        description:
          "Optional shorter title for the projects grid. Defaults to the title.",
      },
    },
    {
      name: "description",
      type: "textarea",
      required: true,
      admin: { description: "Short summary for cards and meta description." },
    },
    {
      name: "coverImage",
      type: "upload",
      relationTo: "media",
      admin: { description: "Card image and detail-page hero." },
    },
    tagsField(),
    {
      name: "sections",
      type: "blocks",
      label: "Case Study Sections",
      blocks: contentBlocks,
      admin: {
        description:
          "The page body, rendered in this order. Drag to reorder.",
      },
    },
    seoField(),
    slugField("title"),
    {
      name: "icon",
      type: "text",
      admin: {
        position: "sidebar",
        description: 'React Bootstrap icon name, e.g. "Eye", "Cpu", "BoxSeam".',
      },
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: {
        position: "sidebar",
        description: "Lower numbers appear first on the projects grid.",
      },
    },
  ],
};
