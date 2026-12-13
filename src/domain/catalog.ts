import { collections, type Collection } from "../data/collections.ts";
import { products } from "../data/products.ts";
import type { Gender, Product, ProductImage } from "../types/product.ts";

const NEW_FROM = "2026-09-01";

export { products };

export function getProduct(productId: string): Product | undefined {
  return products.find((product) => product.id === productId);
}

export function productsInCollection(name: Collection["name"]): Product[] {
  return products.filter((product) => product.collection === name);
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((item) => item.collection === product.collection && item.id !== product.id)
    .slice(0, limit);
}

export function isNewArrival(product: Product): boolean {
  return product.createdAt >= NEW_FROM;
}

export function genderLabel(gender: Gender): string {
  if (gender === "women") return "Womenswear";
  if (gender === "men") return "Menswear";
  return "Unisex";
}

export function pieceCount(): number {
  return products.length;
}

export function houseCount(): number {
  return new Set(products.map((product) => product.brand)).size;
}

export interface CollectionSummary {
  slug: string;
  name: Collection["name"];
  season: string;
  description: string;
  featured: boolean;
  coverProductId: string;
  productCount: number;
  cover: ProductImage;
}

export function collectionSummaries(): CollectionSummary[] {
  return collections.map((collection) => {
    const pieces = productsInCollection(collection.name);
    const coverProduct = pieces.find((product) => product.id === collection.coverProductId);
    const cover = coverProduct?.images[0];
    if (!cover) {
      throw new Error(`Missing cover image for ${collection.name}`);
    }
    return { ...collection, productCount: pieces.length, cover };
  });
}

export function featuredCollections(): CollectionSummary[] {
  return collectionSummaries().filter((collection) => collection.featured);
}
