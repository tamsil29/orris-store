import type { Product } from "../types/product.ts";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const FREE_SHIPPING_AT = 250;

export function formatMoney(amount: number): string {
  return money.format(amount);
}

export function sellingPrice(product: Product): number {
  return Math.min(product.originalPrice, product.discountedPrice);
}

export function isOnSale(product: Product): boolean {
  return product.discountedPrice < product.originalPrice;
}

export function discountPercent(product: Product): number {
  if (!isOnSale(product) || product.originalPrice <= 0) return 0;
  return Math.round(((product.originalPrice - product.discountedPrice) / product.originalPrice) * 100);
}

export function formatAdded(isoDate: string): string {
  const [year, month] = isoDate.split("-");
  if (!year || !month) return isoDate;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, 15));
  const monthName = new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" }).format(date);
  return `${monthName} ${year}`;
}

export function shippingNote(subtotal: number): string | null {
  if (subtotal <= 0) return null;
  if (subtotal >= FREE_SHIPPING_AT) return "Complimentary shipping is included with this bag.";
  return `${formatMoney(FREE_SHIPPING_AT - subtotal)} away from complimentary shipping.`;
}
