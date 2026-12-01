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
 * All section styling lives here, never in the content.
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
  return (
    <h2 className="text-2xl font-semibold tracking-[-0.025em] text-white mb-3">
      {children}
    </h2>
  );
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
        const sectionId = `section-${i}`;

        switch (block.blockType) {
          case "prose":
            return (
              <section key={key} id={sectionId} className="mb-10 scroll-mt-24">
                <Heading>{block.heading}</Heading>
                <RichText data={block.body} />
              </section>
            );

          case "bulletList": {
            const numbered = block.style === "numbered";
            const ListTag = numbered ? "ol" : "ul";
            return (
              <section key={key} id={sectionId} className="mb-10 scroll-mt-24">
                <Heading>{block.heading}</Heading>
                <ListTag
                  className={`${
                    numbered ? "list-decimal" : "list-disc"
                  } pl-5 text-ink-secondary leading-relaxed space-y-2`}
                >
                  {(block.items ?? []).map((item, j) => (
                    <li key={item.id ?? j}>
                      {item.lead ? (
                        <>
                          <strong className="text-white font-semibold">
                            {item.lead}
                          </strong>{" "}
                          {item.text}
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
              <section key={key} id={sectionId} className="mb-10 scroll-mt-24">
                <div className="bg-surface border border-line rounded-xl p-5">
                  {block.heading && (
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {block.heading}
                    </h3>
                  )}
                  <RichText data={block.body} />
                </div>
              </section>
            );

          case "diagram":
            return (
              <section key={key} id={sectionId} className="mb-10 scroll-mt-24 min-w-0">
                <Heading>{block.heading}</Heading>
                <div className="bg-surface border border-line rounded-xl overflow-hidden min-w-0">
                  <div className="px-4 py-2 border-b border-line-subtle bg-elevated flex items-center justify-between font-mono text-xs text-ink-muted">
                    <span>architecture.txt</span>
                    <span>System Diagram</span>
                  </div>
                  <pre className="p-4 sm:p-5 overflow-x-auto font-mono text-xs sm:text-sm text-ink leading-relaxed whitespace-pre">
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
              <div key={key} id={sectionId} className="scroll-mt-24">
                <Showcase
                  heading={block.heading}
                  images={images}
                  note={block.note}
                />
              </div>
            );
          }

          default:
            return null;
        }
      })}
    </>
  );
}
