import { collectionSummaries, pieceCount } from "../../domain/catalog.ts";
import { Eyebrow } from "../ui/Eyebrow.tsx";
import { CollectionSection } from "./CollectionSection.tsx";

export function ProductListing() {
  const collections = collectionSummaries();

  return (
    <div id="the-edit" className="scroll-mt-32">
      <div className="mx-auto max-w-[1440px] px-5 pb-4 pt-16 md:px-8 md:pt-20">
        <Eyebrow>The edit</Eyebrow>
        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-xl font-serif text-4xl leading-none text-balance md:text-6xl">Every piece in the house.</h2>
          <p className="max-w-sm text-sm leading-relaxed text-mute">
            {pieceCount()} pieces, grouped by the collection they were chosen for. Prices in USD.
          </p>
        </div>
      </div>
      {collections.map((collection, index) => (
        <CollectionSection key={collection.slug} collection={collection} index={index} />
      ))}
    </div>
  );
}
