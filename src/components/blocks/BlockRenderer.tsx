import type { PayloadPageBlock } from "@/lib/payload";
import { HeroBlock } from "./HeroBlock";
import { ContentBlock } from "./ContentBlock";

interface Props {
  blocks: PayloadPageBlock[];
  docId: string;
  blocksField?: string;
}

export function BlockRenderer({ blocks, docId, blocksField = "blocks" }: Props) {
  return (
    <>
      {blocks.map((block) => {
        switch (block.blockType) {
          case "hero":
            return <HeroBlock key={block.id} block={block} docId={docId} blocksField={blocksField} />;
          case "content":
            return <ContentBlock key={block.id} block={block} docId={docId} blocksField={blocksField} />;
          default:
            return null;
        }
      })}
    </>
  );
}
