import type { GlobalConfig, Field } from "payload";

/** A simple "list of lines" array field (skills, tools, languages, awards…). */
const textList = (name: string, label: string, description?: string): Field => ({
  name,
  type: "array",
  label,
  admin: description ? { description } : undefined,
  fields: [{ name: "text", type: "text", required: true }],
});

/**
 * The /resume page content. A single document, so it's a global (like
 * site-settings) rather than a collection. The contact email and GitHub/
 * LinkedIn links are intentionally NOT here — they're read from site-settings
 * so there's one place to edit them; only resume-specific contact bits
 * (location, website) live below.
 */
export const Resume: GlobalConfig = {
  slug: "resume",
  label: "Resume",
  access: {
    read: () => true,
  },
  admin: {
    description: "Content of the /resume page. Editable without a code change.",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Sidebar",
          fields: [
            {
              name: "contact",
              type: "group",
              label: "Contact",
              admin: {
                description:
                  "Email and GitHub/LinkedIn come from Site Settings; add only the extras here.",
              },
              fields: [
                { name: "location", type: "text", admin: { description: "e.g. Jakarta, Indonesia." } },
                { name: "website", type: "text", admin: { description: "e.g. yvnalvworks.com." } },
              ],
            },
            textList("skills", "Skills"),
            textList("tools", "Tools & Stack"),
            textList("languages", "Languages", 'e.g. "English – Professional Working Proficiency".'),
            textList("awards", "Awards"),
          ],
        },
        {
          label: "Main",
          fields: [
            {
              name: "summary",
              type: "textarea",
              admin: { description: "The summary paragraph at the top of the main column." },
            },
            {
              name: "experience",
              type: "array",
              label: "Professional Experience",
              fields: [
                { name: "title", type: "text", required: true },
                { name: "time", type: "text", required: true, admin: { description: "e.g. 2020 – Present." } },
                {
                  name: "bullets",
                  type: "array",
                  fields: [{ name: "text", type: "text", required: true }],
                },
              ],
            },
            {
              name: "education",
              type: "array",
              label: "Education",
              fields: [
                { name: "degree", type: "text", required: true },
                { name: "institution", type: "text", admin: { description: "Incl. years, e.g. \"Universitas X, 2011 – 2015\"." } },
                { name: "note", type: "text", admin: { description: "Optional, e.g. \"GPA: 3.25 / 4.0\"." } },
              ],
            },
          ],
        },
        {
          label: "Skill Proficiency",
          fields: [
            {
              name: "skillProficiency",
              type: "array",
              label: "Skill proficiency bars",
              fields: [
                { name: "name", type: "text", required: true },
                {
                  name: "level",
                  type: "number",
                  required: true,
                  min: 0,
                  max: 100,
                  admin: { description: "Percentage 0–100." },
                },
              ],
            },
          ],
        },
        {
          label: "Certificates",
          fields: [
            {
              name: "certificates",
              type: "array",
              label: "Certificates",
              fields: [
                { name: "title", type: "text", required: true },
                { name: "issuedBy", type: "text", required: true },
                { name: "year", type: "number" },
                { name: "description", type: "textarea" },
              ],
            },
          ],
        },
      ],
    },
  ],
};
