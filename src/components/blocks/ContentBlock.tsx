import { LexicalRichText } from "@/lib/lexical-to-html";
import { payloadBlockAttrs } from "@/lib/payload-attrs";
import type { PayloadContentBlock } from "@/lib/payload";

interface Props {
  block: PayloadContentBlock;
  docId: string;
  blocksField: string;
}

export function ContentBlock({ block, docId, blocksField }: Props) {
  return (
    <section
      {...payloadBlockAttrs({
        collection: "pages",
        docId,
        field: blocksField,
        blockId: block.id,
        blockName: block.blockName ?? null,
      })}
      data-nocms-component="content-block"
      className="py-12 lg:py-16 bg-background"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {block.heading && (
          <h2
            data-role="heading"
            data-payload-subfield="heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-text mb-6"
          >
            {block.heading}
          </h2>
        )}
        <div data-payload-subfield="body">
          <LexicalRichText
            value={block.body}
            className="text-text leading-relaxed prose prose-lg max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
