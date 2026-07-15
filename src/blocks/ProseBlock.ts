import type { Block } from "payload";
import { proseEditor } from "@/lib/editor";

/** A titled paragraph section, e.g. "Background", "Our Approach", "Results". */
export const ProseBlock: Block = {
  slug: "prose",
  interfaceName: "ProseBlock",
  labels: { singular: "Prose", plural: "Prose" },
  fields: [
    {
      name: "heading",
      type: "text",
      admin: { description: "Section title. Leave blank for a continuation paragraph." },
    },
    {
      name: "body",
      type: "richText",
      required: true,
      editor: proseEditor(),
    },
  ],
};
