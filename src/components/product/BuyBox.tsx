import { Link } from "react-router-dom";
import { formatAdded, formatMoney, FREE_SHIPPING_AT } from "../../domain/format.ts";
import { genderLabel } from "../../domain/catalog.ts";
import type { Product } from "../../types/product.ts";
import type { ProductSelection } from "../../hooks/useProductSelection.ts";
import { AddToCartButton } from "./AddToCartButton.tsx";
import { ColourSelector } from "./ColourSelector.tsx";
import { PriceTag } from "./PriceTag.tsx";
import { Rating } from "./Rating.tsx";
import { SizeSelector } from "./SizeSelector.tsx";

export function BuyBox({ product, selection }: { product: Product; selection: ProductSelection }) {
  const note = selection.added ? "Added to your bag." : selection.intent.note;

  return (
    <div>
      <p className="text-[0.68rem] uppercase tracking-[0.18em] text-mute">
        {product.brand} · {genderLabel(product.gender)}
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-[0.95] text-balance md:text-5xl">{product.name}</h1>
      <div className="mt-4">
        <PriceTag product={product} large />
      </div>
      <div className="mt-3">
        <Rating rating={product.rating} reviewCount={product.reviewCount} />
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <p className="text-[0.68rem] uppercase tracking-[0.18em]">Colour</p>
          <p className="text-sm">{selection.colour.name}</p>
        </div>
        <ColourSelector colours={selection.colours} value={selection.colourId} onChange={selection.setColourId} />
      </div>

      <div className="mt-8">
        {product.sizes.length > 1 ? (
          <>
            <div className="mb-3 flex items-baseline justify-between">
              <p className="text-[0.68rem] uppercase tracking-[0.18em]">Size</p>
              <p className="text-sm text-mute">{selection.size ?? "Choose a size"}</p>
            </div>
            <SizeSelector options={selection.sizes} value={selection.size} onChange={selection.setSize} />
          </>
        ) : (
          <p className="text-sm text-mute">One size</p>
        )}
      </div>

      <div className="mt-8">
        <AddToCartButton
          label={selection.added ? "Added to bag" : selection.intent.label}
          enabled={selection.intent.enabled}
          onAdd={selection.add}
        />
        <p className="mt-3 min-h-5 text-sm text-mute" aria-live="polite">
          {note}
        </p>
      </div>

      <p className="mt-6 text-sm leading-7 text-ink/85">{product.description}</p>

      <dl className="mt-8 space-y-3 border-t border-line pt-6 text-sm">
        <div className="grid grid-cols-[7rem_1fr] gap-3">
          <dt className="text-mute">Material</dt>
          <dd>{product.material}</dd>
        </div>
        <div className="grid grid-cols-[7rem_1fr] gap-3">
          <dt className="text-mute">Collection</dt>
          <dd>{product.collection}</dd>
        </div>
        <div className="grid grid-cols-[7rem_1fr] gap-3">
          <dt className="text-mute">Category</dt>
          <dd>
            {product.category} · {product.subcategory}
          </dd>
        </div>
        <div className="grid grid-cols-[7rem_1fr] gap-3">
          <dt className="text-mute">Added</dt>
          <dd>{formatAdded(product.createdAt)}</dd>
        </div>
        <div className="grid grid-cols-[7rem_1fr] gap-3">
          <dt className="text-mute">Notes</dt>
          <dd>{product.tags.join(" · ")}</dd>
        </div>
      </dl>

      <p className="mt-6 text-sm leading-relaxed text-mute">
        Complimentary shipping over {formatMoney(FREE_SHIPPING_AT)}. Unworn returns within 14 days. Prices in USD.
      </p>
      <Link to="/#the-edit" className="mt-4 inline-block text-[0.68rem] uppercase tracking-[0.16em] text-mute underline underline-offset-4">
        Back to the edit
      </Link>
    </div>
  );
}
