import type { GlobalConfig } from "payload";

/**
 * Single source of truth for site-wide values that were previously hard-coded
 * (and inconsistent) across pages: the contact email, social links, and the
 * home hero copy. Editable at /admin without a code change.
 */
export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site Settings",
  access: {
    read: () => true,
  },
  admin: {
    description:
      "Contact email, social links and home hero — used across the whole site.",
  },
  fields: [
    {
      name: "contactEmail",
      type: "email",
      required: true,
      admin: { description: "Used by every 'Email me' button and mailto link." },
    },
    {
      name: "socials",
      type: "group",
      label: "Social links",
      fields: [
        { name: "github", type: "text", admin: { description: "Full URL." } },
        { name: "linkedin", type: "text", admin: { description: "Full URL." } },
        { name: "instagram", type: "text", admin: { description: "Full URL." } },
      ],
    },
    {
      name: "hero",
      type: "group",
      label: "Home hero",
      fields: [
        { name: "name", type: "text", admin: { description: "e.g. Yovan Alvianto." } },
        {
          name: "headline",
          type: "text",
          admin: { description: "Large heading. Use a newline for the line break." },
        },
        {
          name: "intro",
          type: "textarea",
          admin: { description: "Short intro paragraph under the headline." },
        },
        {
          name: "profileImage",
          type: "upload",
          relationTo: "media",
          admin: { description: "Round avatar. Falls back to /profile2.png." },
        },
        {
          name: "resume",
          type: "upload",
          relationTo: "media",
          admin: {
            description:
              "Resume/CV file for the Download Resume button. Falls back to the bundled PDF.",
          },
        },
      ],
    },
  ],
};
