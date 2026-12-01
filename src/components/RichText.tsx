import {
  RichText as PayloadRichText,
  type JSXConvertersFunction,
} from "@payloadcms/richtext-lexical/react";
import type {
  DefaultNodeTypes,
  SerializedBlockNode,
} from "@payloadcms/richtext-lexical";

type CodeBlockData = {
  blockType: "code";
  language?: string | null;
  code: string;
};

type NodeTypes = DefaultNodeTypes | SerializedBlockNode<CodeBlockData>;

const converters: JSXConvertersFunction<NodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  blocks: {
    code: ({ node }) => (
      <pre className="my-6 overflow-x-auto rounded-xl bg-surface border border-line p-4 font-mono text-sm">
        <code className="text-ink">{node.fields.code}</code>
      </pre>
    ),
  },
});

/**
 * Renders a Payload rich-text (Lexical) value as styled JSX.
 */
export default function RichText({
  data,
  className = "",
}: {
  data: Parameters<typeof PayloadRichText>[0]["data"];
  className?: string;
}) {
  return (
    <div
      className={[
        "max-w-none text-ink-secondary leading-[1.72]",
        "[&_p]:mb-5",
        "[&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-[-0.025em] [&_h2]:text-white [&_h2]:mt-10 [&_h2]:mb-3",
        "[&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white [&_h3]:mt-8 [&_h3]:mb-2",
        "[&_h4]:text-lg [&_h4]:font-semibold [&_h4]:text-white [&_h4]:mt-6 [&_h4]:mb-2",
        "[&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-5 [&_ul]:space-y-2",
        "[&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-5 [&_ol]:space-y-2",
        "[&_a]:text-accent [&_a]:underline hover:[&_a]:text-white",
        "[&_strong]:text-white [&_strong]:font-semibold",
        "[&_blockquote]:border-l-2 [&_blockquote]:border-accent [&_blockquote]:pl-4",
        "[&_blockquote]:italic [&_blockquote]:text-ink-muted [&_blockquote]:my-6",
        "[&_hr]:border-line [&_hr]:my-10",
        "[&_img]:rounded-xl [&_img]:border [&_img]:border-line [&_img]:my-6",
        "[&_code]:text-accent [&_code]:font-mono",
        className,
      ].join(" ")}
    >
      <PayloadRichText data={data} converters={converters} disableContainer />
    </div>
  );
}
