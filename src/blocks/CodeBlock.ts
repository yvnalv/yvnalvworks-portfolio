import type { Block } from "payload";

/** Code snippet block for long-form writing. Reusable in any rich-text field. */
export const CodeBlock: Block = {
  slug: "code",
  interfaceName: "CodeBlock",
  labels: { singular: "Code", plural: "Code Blocks" },
  fields: [
    {
      name: "language",
      type: "select",
      defaultValue: "text",
      options: [
        { label: "Plain text", value: "text" },
        { label: "Bash", value: "bash" },
        { label: "JSON", value: "json" },
        { label: "JavaScript", value: "javascript" },
        { label: "TypeScript", value: "typescript" },
        { label: "Python", value: "python" },
        { label: "SQL", value: "sql" },
        { label: "YAML", value: "yaml" },
      ],
    },
    {
      name: "code",
      type: "code",
      required: true,
    },
  ],
};
