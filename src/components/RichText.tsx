import {
  RichText as PayloadRichText,
  type JSXConvertersFunction,
} from "@payloadcms/richtext-lexical/react";
import type {
  DefaultNodeTypes,
  SerializedBlockNode,
} from "@payloadcms/richtext-lexical";
import { createHeadingIdGenerator, extractNodeText } from "@/lib/toc";

type CodeBlockData = {
  blockType: "code";
  language?: string | null;
  code: string;
};

type NodeTypes = DefaultNodeTypes | SerializedBlockNode<CodeBlockData>;

function buildConverters(): JSXConvertersFunction<NodeTypes> {
  const nextId = createHeadingIdGenerator();

  return ({ defaultConverters }) => ({
    ...defaultConverters,
    heading: ({ node, nodesToJSX }) => {
      const children = nodesToJSX({ nodes: node.children });
      const Tag = node.tag;
      if (Tag === "h2" || Tag === "h3") {
        const label = extractNodeText(node).trim();
        const id = label ? nextId(label) : undefined;
        return (
          <Tag id={id} className="scroll-mt-28">
            {children}
          </Tag>
        );
      }
      return <Tag>{children}</Tag>;
    },
    blocks: {
      code: ({ node }) => (
        <pre className="my-6 overflow-x-auto vercel-card rounded-2xl p-4 text-sm font-mono">
          <code className="text-gray-200">{node.fields.code}</code>
        </pre>
      ),
    },
  });
}

/**
 * Renders a Payload rich-text (Lexical) value as styled JSX.
 *
 * Shared by every content type with a rich-text field — keeps long-form
 * typography identical across articles, project sections and future pages.
 */
export default function RichText({
  data,
  className = "",
}: {
  data: Parameters<typeof PayloadRichText>[0]["data"];
  className?: string;
}) {
  const converters = buildConverters();

  return (
    // The wrapper is ours: `disableContainer` removes Payload's own container,
    // so the typography classes must live on a div we render — passing both
    // `className` and `disableContainer` to Payload silently drops the classes.
    <div
      className={[
        // Long-form typography tuned for the site's dark theme.
        "max-w-none text-gray-300 leading-relaxed",
        "[&_p]:mb-5",
        "[&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white [&_h2]:mt-10 [&_h2]:mb-3",
        "[&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white [&_h3]:mt-8 [&_h3]:mb-2",
        "[&_h4]:text-lg [&_h4]:font-semibold [&_h4]:text-white [&_h4]:mt-6 [&_h4]:mb-2",
        "[&_ul]:list-disc [&_ul]:list-inside [&_ul]:mb-5 [&_ul]:space-y-2",
        "[&_ol]:list-decimal [&_ol]:list-inside [&_ol]:mb-5 [&_ol]:space-y-2",
        "[&_a]:text-[#c1ff72] [&_a]:underline hover:[&_a]:text-white",
        "[&_strong]:text-white [&_strong]:font-semibold",
        "[&_blockquote]:border-l-2 [&_blockquote]:border-[#c1ff72] [&_blockquote]:pl-4",
        "[&_blockquote]:italic [&_blockquote]:text-gray-400 [&_blockquote]:my-6",
        "[&_hr]:border-border-subtle [&_hr]:my-10",
        "[&_img]:rounded-xl [&_img]:my-6",
        "[&_code]:text-[#c1ff72] [&_code]:font-mono",
        className,
      ].join(" ")}
    >
      <PayloadRichText data={data} converters={converters} disableContainer />
    </div>
  );
}
