import type { Field } from "payload";

/** Free-form tags, rendered as chips and used for filtering. */
export const tagsField = (): Field => ({
  name: "tags",
  type: "array",
  labels: { singular: "Tag", plural: "Tags" },
  admin: {
    description: 'e.g. "Computer Vision", "IoT", "Web App".',
  },
  fields: [
    {
      name: "tag",
      type: "text",
      required: true,
    },
  ],
});
