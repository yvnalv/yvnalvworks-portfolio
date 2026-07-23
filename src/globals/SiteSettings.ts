import type { GlobalConfig, Field } from "payload";

/** A simple "list of lines" array field. */
const textList = (name: string, label: string, description?: string): Field => ({
  name,
  type: "array",
  label,
  admin: description ? { description } : undefined,
  fields: [{ name: "text", type: "text", required: true }],
});

/**
 * Single source of truth for site-wide values that were previously hard-coded
 * (and inconsistent) across pages: the contact email, social links, the home
 * hero copy, and the Contact / Services page microcopy. Editable at /admin
 * without a code change.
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
    {
      name: "contactPage",
      type: "group",
      label: "Contact page",
      admin: { description: "Microcopy for the /contact page (email + socials come from above)." },
      fields: [
        { name: "intro", type: "textarea", admin: { description: "Paragraph under the 'Let's Talk' heading." } },
        { name: "primaryNote", type: "textarea", admin: { description: "Text above the 'Email me' button." } },
        { name: "mailtoSubject", type: "text", admin: { description: "Subject of the prefilled email." } },
        {
          name: "mailtoBody",
          type: "textarea",
          admin: { description: "Prefilled email body (plain text; newlines preserved)." },
        },
        textList("include", "What to include", "Bullet list of what to send in a first message."),
        { name: "includeNote", type: "textarea", admin: { description: "Small note under the 'what to include' list." } },
        {
          name: "channels",
          type: "group",
          label: "Other channels (descriptions)",
          fields: [
            { name: "linkedin", type: "text", admin: { description: "Blurb under the LinkedIn card." } },
            { name: "github", type: "text", admin: { description: "Blurb under the GitHub card." } },
            { name: "instagram", type: "text", admin: { description: "Blurb under the Instagram card." } },
          ],
        },
        { name: "availability", type: "textarea", admin: { description: "Text in the Availability box." } },
      ],
    },
    {
      name: "servicesPage",
      type: "group",
      label: "Services page",
      admin: { description: "Site-level copy on the /services index (the cards come from the Services collection)." },
      fields: [
        { name: "intro", type: "textarea", admin: { description: "Paragraph under the services heading." } },
        { name: "mailtoSubject", type: "text", admin: { description: "Subject of the 'Email me' links." } },
        {
          name: "mailtoBody",
          type: "textarea",
          admin: { description: "Prefilled email body (plain text; newlines preserved)." },
        },
        {
          name: "howItWorks",
          type: "array",
          label: "How projects typically run",
          fields: [
            { name: "title", type: "text", required: true },
            { name: "desc", type: "textarea", required: true },
          ],
        },
        { name: "prepareIntro", type: "textarea", admin: { description: "Intro line for 'What to prepare'." } },
        textList("prepareItems", "What to prepare", "Bullet list for a consultation."),
      ],
    },
  ],
};
