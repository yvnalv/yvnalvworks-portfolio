import {
  AlignFeature,
  BlockquoteFeature,
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  UploadFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";
import { CodeBlock } from "@/blocks/CodeBlock";

/**
 * Long-form, Medium-style editor: write freely with headings, quotes, inline
 * images, code blocks and dividers. Used for article bodies.
 */
export const longFormEditor = () =>
  lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      HeadingFeature({ enabledHeadingSizes: ["h2", "h3", "h4"] }),
      BlockquoteFeature(),
      HorizontalRuleFeature(),
      AlignFeature(),
      UploadFeature({
        collections: {
          media: {
            fields: [
              {
                name: "caption",
                type: "text",
                label: "Caption",
              },
            ],
          },
        },
      }),
      BlocksFeature({ blocks: [CodeBlock] }),
      FixedToolbarFeature(),
      InlineToolbarFeature(),
    ],
  });

/**
 * Restrained editor for prose inside structured layouts (e.g. a project's
 * "Background" section). Formatting only — no images or blocks, so the
 * template keeps control of the page design.
 */
export const proseEditor = () =>
  lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      HeadingFeature({ enabledHeadingSizes: ["h3", "h4"] }),
      BlockquoteFeature(),
      InlineToolbarFeature(),
    ],
  });
