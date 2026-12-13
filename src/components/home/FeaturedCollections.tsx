import { Link } from "react-router-dom";
import { featuredCollections } from "../../domain/catalog.ts";
import { Eyebrow } from "../ui/Eyebrow.tsx";
import { FashionImage } from "../ui/FashionImage.tsx";
import { cx } from "../../lib/cx.ts";

export function FeaturedCollections() {
  const collections = featuredCollections();

  return (
    <section id="collections" className="scroll-mt-32 mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-24">
      <div className="max-w-2xl">
        <Eyebrow>Collections</Eyebrow>
        <h2 className="mt-3 font-serif text-4xl leading-none text-balance md:text-6xl">Begin with a collection.</h2>
      </div>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {collections.map((collection, index) => (
          <Link
            key={collection.slug}
            to={`/#${collection.slug}`}
            className={cx(
              "group relative block min-h-[26rem] overflow-hidden bg-sand",
              index === 0 && "lg:col-span-2 lg:row-span-2 lg:min-h-[42rem]",
            )}
          >
            <FashionImage
              image={collection.cover}
              priority={index === 0}
              sizes={index === 0 ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, 100vw"}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-cream md:p-8">
              <p className="text-[0.68rem] uppercase tracking-[0.2em] text-cream/80">{collection.season}</p>
              <h3 className="mt-2 font-serif text-4xl md:text-5xl">{collection.name}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/85">{collection.description}</p>
              <p className="mt-4 text-[0.68rem] uppercase tracking-[0.18em]">{collection.productCount} pieces</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
