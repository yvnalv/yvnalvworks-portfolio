/**
 * Minimal builders for Lexical editor state, used by the seed script to turn
 * plain strings into the JSON shape Payload's rich-text fields expect.
 */

type Node = Record<string, unknown>;

const textNode = (text: string, bold = false): Node => ({
  type: "text",
  detail: 0,
  format: bold ? 1 : 0,
  mode: "normal",
  style: "",
  text,
  version: 1,
});

/** A paragraph. Pass an array to mix bold/plain runs. */
export const para = (text: string | { text: string; bold?: boolean }[]): Node => ({
  type: "paragraph",
  format: "",
  indent: 0,
  version: 1,
  direction: "ltr",
  textFormat: 0,
  textStyle: "",
  children:
    typeof text === "string"
      ? [textNode(text)]
      : text.map((run) => textNode(run.text, run.bold)),
});

const listItem = (
  text: string | { text: string; bold?: boolean }[],
  value: number,
): Node => ({
  type: "listitem",
  format: "",
  indent: 0,
  version: 1,
  direction: "ltr",
  checked: undefined,
  value,
  children:
    typeof text === "string"
      ? [textNode(text)]
      : text.map((run) => textNode(run.text, run.bold)),
});

const list = (
  items: (string | { text: string; bold?: boolean }[])[],
  ordered: boolean,
): Node => ({
  type: "list",
  format: "",
  indent: 0,
  version: 1,
  direction: "ltr",
  listType: ordered ? "number" : "bullet",
  start: 1,
  tag: ordered ? "ol" : "ul",
  children: items.map((item, i) => listItem(item, i + 1)),
});

export const bullets = (items: (string | { text: string; bold?: boolean }[])[]) =>
  list(items, false);

export const numbers = (items: (string | { text: string; bold?: boolean }[])[]) =>
  list(items, true);

export const heading = (text: string, tag: "h2" | "h3" | "h4" = "h2"): Node => ({
  type: "heading",
  format: "",
  indent: 0,
  version: 1,
  direction: "ltr",
  tag,
  children: [textNode(text)],
});

/** Wrap nodes into a complete editor state. */
export const richText = (...children: Node[]) => ({
  root: {
    type: "root",
    format: "",
    indent: 0,
    version: 1,
    direction: "ltr" as const,
    children,
  },
});
