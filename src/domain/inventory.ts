import type { Product } from "../types/product.ts";

export interface SizeOption {
  size: string;
  stock: number;
}

export type PurchaseIntent =
  | { status: "select-size"; label: string; enabled: false; note: null }
  | { status: "sold-out"; label: string; enabled: false; note: string }
  | { status: "at-limit"; label: string; enabled: false; note: string }
  | { status: "ready"; label: string; enabled: true; note: string | null };

export function variantFor(product: Product, size: string, colourId: string) {
  return product.variants.find((variant) => variant.size === size && variant.colourId === colourId);
}

export function stockFor(product: Product, size: string, colourId: string): number {
  return variantFor(product, size, colourId)?.stock ?? 0;
}

export function sizeOptions(product: Product, colourId: string): SizeOption[] {
  return product.sizes.map((size) => ({ size, stock: stockFor(product, size, colourId) }));
}

export function colourIsAvailable(product: Product, colourId: string): boolean {
  return product.variants.some((variant) => variant.colourId === colourId && variant.stock > 0);
}

export function initialSelection(product: Product): { colourId: string; size: string | null } {
  const colourId = product.colours[0]?.id ?? "";
  const size = product.sizes.length === 1 ? (product.sizes[0] ?? null) : null;
  return { colourId, size };
}

export function purchaseIntent(
  product: Product,
  colourId: string,
  size: string | null,
  quantityInBag: number,
): PurchaseIntent {
  if (!size) {
    const options = sizeOptions(product, colourId);
    if (options.length > 0 && options.every((option) => option.stock <= 0)) {
      return {
        status: "sold-out",
        label: "Sold out",
        enabled: false,
        note: "This colour is out of stock.",
      };
    }
    return { status: "select-size", label: "Select a size", enabled: false, note: null };
  }

  const stock = stockFor(product, size, colourId);
  if (stock <= 0) {
    return {
      status: "sold-out",
      label: "Sold out",
      enabled: false,
      note: "This size and colour is out of stock.",
    };
  }

  if (quantityInBag >= stock) {
    return {
      status: "at-limit",
      label: "In your bag",
      enabled: false,
      note: "Every available piece in this size is already in your bag.",
    };
  }

  const remaining = stock - quantityInBag;
  const note = remaining === 1 ? "Only one left." : remaining <= 3 ? `Only ${remaining} left.` : null;
  return { status: "ready", label: "Add to bag", enabled: true, note };
}
