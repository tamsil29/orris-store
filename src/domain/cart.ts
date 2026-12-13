import { sellingPrice } from "./format.ts";
import { variantFor } from "./inventory.ts";
import type { Product, ProductImage } from "../types/product.ts";

export interface CartLine {
  productId: string;
  size: string;
  colourId: string;
  quantity: number;
}

export interface ResolvedCartLine {
  key: string;
  productId: string;
  name: string;
  brand: string;
  size: string;
  colourId: string;
  colourName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  stock: number;
  image: ProductImage;
}

export function lineKey(line: Pick<CartLine, "productId" | "size" | "colourId">): string {
  return `${line.productId}__${line.size}__${line.colourId}`;
}

export function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== "object" || value === null) return false;
  const line = value as Record<string, unknown>;
  return (
    typeof line.productId === "string" &&
    typeof line.size === "string" &&
    typeof line.colourId === "string" &&
    typeof line.quantity === "number" &&
    Number.isInteger(line.quantity) &&
    line.quantity > 0
  );
}

export function resolveCart(lines: readonly CartLine[], catalog: readonly Product[]): ResolvedCartLine[] {
  const resolved: ResolvedCartLine[] = [];

  for (const line of lines) {
    const product = catalog.find((item) => item.id === line.productId);
    if (!product) continue;
    const colour = product.colours.find((item) => item.id === line.colourId);
    const variant = variantFor(product, line.size, line.colourId);
    const image = product.images[0];
    if (!colour || !variant || variant.stock < 1 || !image) continue;

    const quantity = Math.min(line.quantity, variant.stock);
    resolved.push({
      key: lineKey(line),
      productId: product.id,
      name: product.name,
      brand: product.brand,
      size: line.size,
      colourId: colour.id,
      colourName: colour.name,
      quantity,
      unitPrice: sellingPrice(product),
      lineTotal: sellingPrice(product) * quantity,
      stock: variant.stock,
      image,
    });
  }

  return resolved;
}

export function sanitizeCart(lines: readonly CartLine[], catalog: readonly Product[]): CartLine[] {
  return resolveCart(lines, catalog).map((line) => ({
    productId: line.productId,
    size: line.size,
    colourId: line.colourId,
    quantity: line.quantity,
  }));
}

export function addLine(
  lines: readonly CartLine[],
  addition: CartLine,
  stock: number,
): { lines: CartLine[]; added: number } {
  if (stock <= 0) return { lines: [...lines], added: 0 };

  const key = lineKey(addition);
  const current = lines.find((line) => lineKey(line) === key)?.quantity ?? 0;
  const quantity = Math.min(current + addition.quantity, stock);
  const added = quantity - current;
  if (added <= 0) return { lines: [...lines], added: 0 };

  if (current === 0) {
    return { lines: [...lines, { ...addition, quantity }], added };
  }

  return {
    lines: lines.map((line) => (lineKey(line) === key ? { ...line, quantity } : line)),
    added,
  };
}

export function changeQuantity(
  lines: readonly CartLine[],
  key: string,
  quantity: number,
  stock: number,
): CartLine[] {
  if (quantity < 1) return lines.filter((line) => lineKey(line) !== key);
  const nextQuantity = Math.min(quantity, Math.max(stock, 0));
  if (nextQuantity < 1) return lines.filter((line) => lineKey(line) !== key);
  return lines.map((line) => (lineKey(line) === key ? { ...line, quantity: nextQuantity } : line));
}

export function removeLine(lines: readonly CartLine[], key: string): CartLine[] {
  return lines.filter((line) => lineKey(line) !== key);
}

export function cartItemCount(lines: readonly { quantity: number }[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0);
}

export function cartSubtotal(lines: readonly { lineTotal: number }[]): number {
  return lines.reduce((total, line) => total + line.lineTotal, 0);
}
