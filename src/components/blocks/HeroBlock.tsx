import { mediaUrl, mediaAlt, type PayloadHeroBlock } from "@/lib/payload";
import { payloadBlockAttrs } from "@/lib/payload-attrs";

interface Props {
  block: PayloadHeroBlock;
  docId: string;
  blocksField: string;
}

export function HeroBlock({ block, docId, blocksField }: Props) {
  const image = mediaUrl(block.image);
  const attrs = (field: string) =>
    payloadBlockAttrs({
      collection: "pages",
      docId,
      field: blocksField,
      blockId: block.id,
      blockName: block.blockName ?? null,
    });
  // All fields on this block share the same identity attrs; the `field`
  // parameter here is a sub-key, captured via data-payload-subfield so the
  // inspector can pre-focus the right field in the editor drawer.
  void attrs;

  return (
    <section
      {...payloadBlockAttrs({
        collection: "pages",
        docId,
        field: blocksField,
        blockId: block.id,
        blockName: block.blockName ?? null,
      })}
      data-nocms-component="hero-block"
      className="relative bg-surface py-20 lg:py-28"
    >
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={mediaAlt(block.image)}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
      )}
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h1
          data-role="heading"
          data-payload-subfield="heading"
          className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-text leading-tight"
        >
          {block.heading}
        </h1>
        {block.subheading && (
          <p
            data-role="subheading"
            data-payload-subfield="subheading"
            className="mt-4 text-lg sm:text-xl text-muted max-w-2xl mx-auto"
          >
            {block.subheading}
          </p>
        )}
        {block.ctaLabel && block.ctaHref && (
          <a
            data-role="cta"
            href={block.ctaHref}
            className="mt-8 inline-flex items-center justify-center bg-primary text-white font-semibold px-8 py-4 rounded-md text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            {block.ctaLabel}
          </a>
        )}
      </div>
    </section>
  );
}
