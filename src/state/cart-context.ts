import { createContext, useContext } from "react";
import type { ResolvedCartLine } from "../domain/cart.ts";

export interface CartSelection {
  productId: string;
  size: string;
  colourId: string;
}

export type AddItemResult = { ok: true } | { ok: false; reason: "unavailable" | "stock" };

export interface CartApi {
  lines: ResolvedCartLine[];
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (selection: CartSelection) => AddItemResult;
  setQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
}

export const CartContext = createContext<CartApi | null>(null);

export function useCart(): CartApi {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used within CartProvider");
  return value;
}
