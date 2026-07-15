import type { Block } from "payload";

/**
 * Monospace diagram / snippet panel — used for the ASCII architecture
 * diagrams on the edge-AI, genomics and production-system case studies.
 */
export const DiagramBlock: Block = {
  slug: "diagram",
  interfaceName: "DiagramBlock",
  labels: { singular: "Diagram / Code", plural: "Diagrams / Code" },
  fields: [
    {
      name: "heading",
      type: "text",
    },
    {
      name: "content",
      type: "code",
      required: true,
      admin: {
        description: "Rendered as monospace, preserving whitespace and line breaks.",
      },
    },
  ],
};
