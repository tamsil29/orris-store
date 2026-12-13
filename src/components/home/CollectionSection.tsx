import { productsInCollection, type CollectionSummary } from "../../domain/catalog.ts";
import { Eyebrow } from "../ui/Eyebrow.tsx";
import { ProductGrid } from "../product/ProductGrid.tsx";
import { cx } from "../../lib/cx.ts";

export function CollectionSection({ collection, index }: { collection: CollectionSummary; index: number }) {
  const pieces = productsInCollection(collection.name);

  return (
    <section id={collection.slug} className={cx("scroll-mt-32 border-t border-line", index % 2 === 1 && "bg-cream")}>
      <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
        <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>
              {collection.season} · {collection.productCount} pieces
            </Eyebrow>
            <h2 className="mt-3 font-serif text-4xl leading-none md:text-5xl">{collection.name}</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-mute">{collection.description}</p>
        </div>
        <ProductGrid products={pieces} />
      </div>
    </section>
  );
}
