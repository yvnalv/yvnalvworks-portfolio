import type { Block } from "payload";
import { proseEditor } from "@/lib/editor";

/**
 * A boxed aside, e.g. "Key Contributions", "Key Design Principles",
 * "End-to-end workflow", "Deliverables". Renders in a bordered panel.
 */
export const CalloutBlock: Block = {
  slug: "callout",
  interfaceName: "CalloutBlock",
  labels: { singular: "Callout", plural: "Callouts" },
  fields: [
    {
      name: "heading",
      type: "text",
    },
    {
      name: "body",
      type: "richText",
      required: true,
      editor: proseEditor(),
      admin: { description: "Supports paragraphs and bulleted/numbered lists." },
    },
  ],
};
