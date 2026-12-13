import { collections } from "./collections.ts";
import { defineProduct } from "./define-product.ts";
import { accessories, footwear } from "./footwear.ts";
import { menswear } from "./menswear.ts";
import { womenswear } from "./womenswear.ts";
import type { Product } from "../types/product.ts";

function assertCatalog(items: Product[]): Product[] {
  if (items.length < 50) {
    throw new Error(`Catalog has ${items.length} products; at least 50 are required`);
  }

  const ids = new Set<string>();
  for (const item of items) {
    if (ids.has(item.id)) throw new Error(`Duplicate product id ${item.id}`);
    ids.add(item.id);
    if (item.variants.length !== item.colours.length * item.sizes.length) {
      throw new Error(`${item.id} is missing variant stock`);
    }
    if (item.variants.some((variant) => variant.stock < 0)) {
      throw new Error(`${item.id} has invalid stock`);
    }
  }

  for (const collection of collections) {
    const pieces = items.filter((item) => item.collection === collection.name);
    if (pieces.length === 0) throw new Error(`Empty collection ${collection.name}`);
    const cover = items.find((item) => item.id === collection.coverProductId);
    if (!cover || cover.collection !== collection.name) {
      throw new Error(`Cover product missing for ${collection.name}`);
    }
  }

  return items;
}

export const products: readonly Product[] = assertCatalog(
  [...womenswear, ...menswear, ...footwear, ...accessories].map(defineProduct),
);
