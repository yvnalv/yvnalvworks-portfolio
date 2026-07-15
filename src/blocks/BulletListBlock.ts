import type { Block } from "payload";

/**
 * A titled list, e.g. "The Problems", "Key Features", "Benefits", "Impact".
 * Each item supports an optional bold lead-in ("Barcode Scanning – tracks…").
 */
export const BulletListBlock: Block = {
  slug: "bulletList",
  interfaceName: "BulletListBlock",
  labels: { singular: "Bullet List", plural: "Bullet Lists" },
  fields: [
    {
      name: "heading",
      type: "text",
    },
    {
      name: "style",
      type: "select",
      defaultValue: "bulleted",
      options: [
        { label: "Bulleted", value: "bulleted" },
        { label: "Numbered", value: "numbered" },
      ],
    },
    {
      name: "items",
      type: "array",
      minRows: 1,
      required: true,
      fields: [
        {
          name: "lead",
          type: "text",
          admin: { description: "Optional bold lead-in before the text." },
        },
        {
          name: "text",
          type: "text",
          required: true,
        },
      ],
    },
  ],
};
