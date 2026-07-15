import type { Block } from "payload";

/** Screenshot carousel ("Project Showcase"). */
export const ShowcaseBlock: Block = {
  slug: "showcase",
  interfaceName: "ShowcaseBlock",
  labels: { singular: "Showcase", plural: "Showcases" },
  fields: [
    {
      name: "heading",
      type: "text",
      defaultValue: "Project Showcase",
    },
    {
      name: "images",
      type: "array",
      minRows: 1,
      required: true,
      labels: { singular: "Screenshot", plural: "Screenshots" },
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: true,
        },
      ],
    },
    {
      name: "note",
      type: "text",
      admin: { description: "Caption shown under the carousel." },
    },
  ],
};
