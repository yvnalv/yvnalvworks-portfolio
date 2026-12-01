import RichText from "@/components/RichText";
import Showcase, { type ShowcaseImage } from "@/components/blocks/Showcase";
import type {
  Media,
  ProseBlock,
  BulletListBlock,
  CalloutBlock,
  DiagramBlock,
  ShowcaseBlock,
} from "@/payload-types";

/**
 * Renders an ordered list of CMS section blocks.
 *
 * Shared by any content type using the `contentBlocks` library (projects now,
 * services later) — all section styling lives here, never in the content.
 */

export type ContentBlock =
  | ProseBlock
  | BulletListBlock
  | CalloutBlock
  | DiagramBlock
  | ShowcaseBlock;

const mediaUrl = (m: (number | null) | Media | undefined): ShowcaseImage | null =>
  m && typeof m !== "number" && m.url ? { url: m.url, alt: m.alt ?? "" } : null;

function Heading({ children }: { children?: string | null }) {
  if (!children) return null;
  return <h2 className="text-2xl font-semibold mb-2">{children}</h2>;
}

export default function RenderBlocks({
  blocks,
}: {
  blocks?: ContentBlock[] | null;
}) {
  if (!blocks?.length) return null;

  return (
    <>
      {blocks.map((block, i) => {
        const key = block.id ?? `${block.blockType}-${i}`;

        switch (block.blockType) {
          case "prose":
            return (
              <section key={key} className="mb-10">
                <Heading>{block.heading}</Heading>
                <RichText data={block.body} />
              </section>
            );

          case "bulletList": {
            const numbered = block.style === "numbered";
            const ListTag = numbered ? "ol" : "ul";
            return (
              <section key={key} className="mb-10">
                <Heading>{block.heading}</Heading>
                <ListTag
                  className={`${
                    numbered ? "list-decimal" : "list-disc"
                  } list-inside text-gray-300 leading-relaxed space-y-2`}
                >
                  {(block.items ?? []).map((item, j) => (
                    <li key={item.id ?? j}>
                      {item.lead ? (
                        <>
                          <b>{item.lead}</b> {item.text}
                        </>
                      ) : (
                        item.text
                      )}
                    </li>
                  ))}
                </ListTag>
              </section>
            );
          }

          case "callout":
            return (
              <section key={key} className="mb-10">
                <div className="bg-surface border border-border-subtle rounded p-4">
                  {block.heading && (
                    <h3 className="text-lg font-semibold mb-2">{block.heading}</h3>
                  )}
                  <RichText data={block.body} />
                </div>
              </section>
            );

          case "diagram":
            return (
              <section key={key} className="mb-10">
                <Heading>{block.heading}</Heading>
                <div className="bg-surface border border-border-subtle rounded p-4 overflow-x-auto">
                  <pre className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {block.content}
                  </pre>
                </div>
              </section>
            );

          case "showcase": {
            const images = (block.images ?? [])
              .map((row) => mediaUrl(row.image))
              .filter((x): x is ShowcaseImage => x !== null);

            return (
              <Showcase
                key={key}
                heading={block.heading}
                images={images}
                note={block.note}
              />
            );
          }

          default:
            return null;
        }
      })}
    </>
  );
}
