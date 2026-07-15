import { ProseBlock } from "./ProseBlock";
import { BulletListBlock } from "./BulletListBlock";
import { CalloutBlock } from "./CalloutBlock";
import { DiagramBlock } from "./DiagramBlock";
import { ShowcaseBlock } from "./ShowcaseBlock";

export { ProseBlock, BulletListBlock, CalloutBlock, DiagramBlock, ShowcaseBlock };
export { CodeBlock } from "./CodeBlock";

/**
 * The reusable section library. Any content type that needs an ordered,
 * template-controlled page body can use these (projects now, services in M2).
 */
export const contentBlocks = [
  ProseBlock,
  BulletListBlock,
  CalloutBlock,
  DiagramBlock,
  ShowcaseBlock,
];
