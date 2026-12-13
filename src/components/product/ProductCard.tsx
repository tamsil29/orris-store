import { Link } from "react-router-dom";
import { isNewArrival } from "../../domain/catalog.ts";
import { isOnSale } from "../../domain/format.ts";
import type { Product } from "../../types/product.ts";
import { FashionImage } from "../ui/FashionImage.tsx";
import { PriceTag } from "./PriceTag.tsx";

export function ProductCard({ product }: { product: Product }) {
  const primary = product.images[0];
  const secondary = product.images[1];
  if (!primary) return null;

  return (
    <article>
      <Link to={`/products/${product.id}`} className="group block">
        <div className="relative aspect-[3/4] overflow-hidden bg-sand">
          <FashionImage
            image={primary}
            alt=""
            sizes="(min-width: 1280px) 23vw, (min-width: 1024px) 30vw, 50vw"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          />
          {secondary ? (
            <FashionImage
              image={secondary}
              alt=""
              sizes="(min-width: 1280px) 23vw, (min-width: 1024px) 30vw, 50vw"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:opacity-100"
            />
          ) : null}
          <div className="absolute left-3 top-3 flex flex-col items-start gap-1">
            {isNewArrival(product) ? (
              <span className="bg-cream/90 px-2 py-1 text-[0.62rem] font-medium uppercase tracking-[0.16em]">New</span>
            ) : null}
            {isOnSale(product) ? (
              <span className="bg-cream/90 px-2 py-1 text-[0.62rem] font-medium uppercase tracking-[0.16em]">Reduced</span>
            ) : null}
          </div>
        </div>
        <div className="mt-3 space-y-1">
          <p className="text-[0.68rem] uppercase tracking-[0.16em] text-mute">{product.brand}</p>
          <h3 className="font-serif text-[1.35rem] leading-tight text-balance text-ink underline-offset-4 group-hover:underline">
            {product.name}
          </h3>
          <PriceTag product={product} />
        </div>
      </Link>
      <ul className="mt-2 flex gap-1.5" aria-label="Available colours">
        {product.colours.slice(0, 4).map((colour) => (
          <li
            key={colour.id}
            title={colour.name}
            className="h-3 w-3 rounded-full ring-1 ring-black/15"
            style={{ backgroundColor: colour.hex }}
          />
        ))}
      </ul>
    </article>
  );
}
