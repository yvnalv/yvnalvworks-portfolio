import type { CollectionConfig } from "payload";

import { slugField } from "@/fields/slug";
import { tagsField } from "@/fields/tags";
import { seoField } from "@/fields/seo";
import { longFormEditor } from "@/lib/editor";
import { publishedOnly } from "@/access/publishedOnly";

/**
 * Free-form, long-form writing (Medium-style). Unlike Projects, Articles have
 * no fixed section structure — the whole body is one rich-text field.
 */
export const Articles: CollectionConfig = {
  slug: "articles",
  labels: { singular: "Article", plural: "Articles" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "publishedAt", "_status", "updatedAt"],
    description: "Write freely: headings, quotes, images, code, dividers.",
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
    },
    {
      name: "description",
      type: "textarea",
      required: true,
      admin: {
        description: "Short summary for cards, listings and meta description.",
      },
    },
    {
      name: "coverImage",
      type: "upload",
      relationTo: "media",
      admin: {
        description: "Shown on the article card and at the top of the article.",
      },
    },
    {
      // The Medium-style canvas.
      name: "content",
      type: "richText",
      required: true,
      editor: longFormEditor(),
      admin: {
        description: "The article body. Write naturally — this renders as-is.",
      },
    },
    tagsField(),
    seoField(),
    slugField("title"),
    {
      name: "publishedAt",
      type: "date",
      admin: {
        position: "sidebar",
        description: "Used for ordering and display.",
        date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" },
      },
      hooks: {
        beforeChange: [
          ({ value, siblingData }) => {
            // Stamp a publish date the first time it goes live.
            if (!value && siblingData?._status === "published") return new Date();
            return value;
          },
        ],
      },
    },
  ],
};
