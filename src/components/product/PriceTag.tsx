import { discountPercent, formatMoney, isOnSale } from "../../domain/format.ts";
import type { Product } from "../../types/product.ts";

export function PriceTag({ product, large = false }: { product: Product; large?: boolean }) {
  const onSale = isOnSale(product);
  const current = formatMoney(onSale ? product.discountedPrice : product.originalPrice);
  const original = formatMoney(product.originalPrice);
  const sizeClass = large ? "text-lg" : "text-sm";

  return (
    <p className={`${sizeClass} tabular-nums`}>
      <span className="sr-only">
        {onSale ? `Reduced to ${current} from ${original}` : current}
      </span>
      <span aria-hidden="true" className={onSale ? "text-clay" : undefined}>
        {current}
      </span>
      {onSale ? (
        <>
          <span aria-hidden="true" className="ml-2 text-mute line-through">
            {original}
          </span>
          {large ? (
            <span aria-hidden="true" className="ml-2 text-[0.68rem] uppercase tracking-[0.14em] text-mute">
              {discountPercent(product)}% off
            </span>
          ) : null}
        </>
      ) : null}
    </p>
  );
}
