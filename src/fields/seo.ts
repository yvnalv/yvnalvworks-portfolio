import type { Field } from "payload";

/**
 * Optional per-document SEO overrides. When blank, pages fall back to the
 * document's own title/description/cover image.
 */
export const seoField = (): Field => ({
  name: "seo",
  type: "group",
  label: "SEO",
  admin: {
    description: "Optional. Leave blank to use the title, description and cover image.",
  },
  fields: [
    {
      name: "metaTitle",
      type: "text",
      admin: { description: "Overrides the <title> tag." },
    },
    {
      name: "metaDescription",
      type: "textarea",
      admin: { description: "Overrides the meta description (~155 chars)." },
    },
    {
      name: "ogImage",
      type: "upload",
      relationTo: "media",
      admin: { description: "Overrides the social share image." },
    },
  ],
});
