import type { Field } from "payload";
import { slugify } from "@/lib/slugify";

/**
 * URL slug. Auto-derived from `sourceField` when left blank, but always
 * editable — existing slugs must stay stable for SEO.
 */
export const slugField = (sourceField = "title"): Field => ({
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: {
    position: "sidebar",
    description: "URL path segment. Changing this changes the public URL.",
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === "string" && value.length > 0) return slugify(value);
        const source = data?.[sourceField];
        return typeof source === "string" ? slugify(source) : value;
      },
    ],
  },
});
