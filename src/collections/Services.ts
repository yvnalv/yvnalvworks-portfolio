import type { CollectionConfig, Field } from "payload";

import { slugField } from "@/fields/slug";
import { tagsField } from "@/fields/tags";
import { seoField } from "@/fields/seo";
import { publishedOnly } from "@/access/publishedOnly";

/** A simple "list of lines" array field (outcomes, deliverables, prepare…). */
const textList = (name: string, label: string, description?: string): Field => ({
  name,
  type: "array",
  label,
  admin: description ? { description } : undefined,
  fields: [{ name: "text", type: "text", required: true }],
});

/**
 * Services. Unlike projects, every service page follows the exact same layout
 * (intro → outcomes → use cases → process → deliverables → featured projects →
 * CTA), so this is modelled with fixed fields and rendered by one template.
 */
export const Services: CollectionConfig = {
  slug: "services",
  labels: { singular: "Service", plural: "Services" },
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
    },
    {
      name: "summary",
      type: "textarea",
      required: true,
      admin: { description: "Short line for the services grid card + meta description." },
    },
    {
      name: "intro",
      type: "textarea",
      required: true,
      admin: { description: "The hero paragraph on the service page." },
    },
    tagsField(),
    {
      type: "tabs",
      tabs: [
        {
          label: "Content",
          fields: [
            textList("outcomes", "Outcomes"),
            {
              name: "useCases",
              type: "array",
              label: "Common use cases",
              fields: [
                { name: "title", type: "text", required: true },
                { name: "description", type: "text", required: true },
              ],
            },
            textList("process", "How I work", "Ordered steps."),
            textList("deliverables", "What you get"),
          ],
        },
        {
          label: "Projects & CTA",
          fields: [
            {
              name: "featuredProjects",
              type: "relationship",
              relationTo: "projects",
              hasMany: true,
              admin: { description: "Projects shown as proof for this service." },
            },
            {
              name: "projectsHeading",
              type: "text",
              defaultValue: "Featured Projects",
              admin: { description: '"Featured Projects" or "Related Projects".' },
            },
            {
              name: "cta",
              type: "group",
              label: "Call to action",
              fields: [
                { name: "heading", type: "text", defaultValue: "Ready to talk?" },
                { name: "body", type: "textarea" },
                textList("prepare", "What to prepare"),
              ],
            },
            {
              name: "inquirySubject",
              type: "text",
              admin: { description: "Subject line for the contact email." },
            },
            {
              name: "inquiryBody",
              type: "textarea",
              admin: {
                description:
                  "Prefilled contact email body (plain text; newlines preserved).",
              },
            },
          ],
        },
      ],
    },
    seoField(),
    slugField("title"),
    {
      name: "heroCtaLabel",
      type: "text",
      defaultValue: "Discuss a project",
      admin: { position: "sidebar" },
    },
    {
      name: "icon",
      type: "text",
      admin: {
        position: "sidebar",
        description:
          'React Bootstrap icon for the grid card, e.g. "GraphUp", "Eye", "Cpu".',
      },
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: { position: "sidebar", description: "Lower numbers appear first." },
    },
  ],
};
