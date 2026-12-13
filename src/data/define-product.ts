import { palette } from "./palette.ts";
import type { Colour, Product, ProductImage } from "../types/product.ts";
import type { ProductDraft } from "./product-draft.ts";

function hashString(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function stockFor(
  productId: string,
  colourIndex: number,
  size: string,
  sizes: readonly string[],
  singleSku: boolean,
): number {
  if (singleSku) {
    return (hashString(productId) % 6) + 4;
  }

  const popular = sizes[Math.min(2, sizes.length - 1)] ?? size;
  const hash = hashString(`${productId}:${colourIndex}:${size}`);
  if (size === popular && hash % 3 === 0) return 0;
  if (hash % 17 === 0) return 0;
  if (hash % 11 === 0) return 1;
  return (hash % 6) + 2;
}

function toImages(name: string, brand: string, photoIds: readonly string[]): ProductImage[] {
  return photoIds.map((photoId, index) => ({
    photoId,
    alt: index === 0 ? `${name} by ${brand}` : `${name}, alternate view ${index + 1}`,
  }));
}

export function defineProduct(draft: ProductDraft): Product {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.createdAt)) {
    throw new Error(`${draft.id} has an invalid creation date`);
  }
  if (draft.discountedPrice > draft.originalPrice || draft.originalPrice <= 0) {
    throw new Error(`${draft.id} has an invalid price`);
  }
  if (draft.rating < 0 || draft.rating > 5 || draft.reviewCount < 0) {
    throw new Error(`${draft.id} has an invalid rating`);
  }
  if (draft.colours.length === 0 || draft.sizes.length === 0) {
    throw new Error(`${draft.id} needs colours and sizes`);
  }
  if (draft.images.length < 1 || new Set(draft.images).size !== draft.images.length) {
    throw new Error(`${draft.id} needs distinct images`);
  }

  const colours: Colour[] = draft.colours.map((id) => palette[id]);
  const sizes = [...draft.sizes];
  const singleSku = colours.length === 1 && sizes.length === 1;

  return {
    id: draft.id,
    name: draft.name,
    brand: draft.brand,
    category: draft.category,
    subcategory: draft.subcategory,
    gender: draft.gender,
    description: draft.description,
    tags: [...draft.tags],
    originalPrice: draft.originalPrice,
    discountedPrice: draft.discountedPrice,
    sizes,
    colours,
    variants: colours.flatMap((colour, colourIndex) =>
      sizes.map((size) => ({
        sku: `${draft.id}-${colour.id}-${size}`.toLowerCase().replace(/\s+/g, "-"),
        size,
        colourId: colour.id,
        stock: stockFor(draft.id, colourIndex, size, sizes, singleSku),
      })),
    ),
    rating: draft.rating,
    reviewCount: draft.reviewCount,
    material: draft.material,
    collection: draft.collection,
    createdAt: draft.createdAt,
    images: toImages(draft.name, draft.brand, draft.images),
  };
}
