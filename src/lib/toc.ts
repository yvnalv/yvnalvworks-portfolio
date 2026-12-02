export type TocItem = {
  id: string;
  label: string;
  level: 2 | 3;
};

export function slugifyHeading(text: string): string {
  const slug = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  return slug || "section";
}

export function createHeadingIdGenerator() {
  const seen = new Map<string, number>();
  return (text: string): string => {
    const base = slugifyHeading(text);
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    return count === 1 ? base : `${base}-${count}`;
  };
}

type LexicalLikeNode = {
  type?: string;
  tag?: string;
  text?: string;
  children?: LexicalLikeNode[];
};

export function extractNodeText(node: LexicalLikeNode): string {
  if (typeof node.text === "string") return node.text;
  if (!Array.isArray(node.children)) return "";
  return node.children.map(extractNodeText).join("");
}

/**
 * Extracts h2/h3 headings from a Payload Lexical JSON document with the same
 * deterministic IDs attached by RichText's heading converter.
 */
export function extractLexicalHeadings(data: unknown): TocItem[] {
  const root = (data as { root?: LexicalLikeNode } | null | undefined)?.root;
  if (!root || !Array.isArray(root.children)) return [];

  const nextId = createHeadingIdGenerator();
  const items: TocItem[] = [];

  const walk = (nodes: LexicalLikeNode[]) => {
    for (const node of nodes) {
      if (node.type === "heading" && (node.tag === "h2" || node.tag === "h3")) {
        const label = extractNodeText(node).trim();
        if (label) {
          items.push({
            id: nextId(label),
            label,
            level: node.tag === "h3" ? 3 : 2,
          });
        }
      } else if (Array.isArray(node.children)) {
        walk(node.children);
      }
    }
  };

  walk(root.children);
  return items;
}
