import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  addLine,
  cartItemCount,
  cartSubtotal,
  changeQuantity,
  isCartLine,
  lineKey,
  removeLine,
  resolveCart,
  sanitizeCart,
  type CartLine,
} from "../domain/cart.ts";
import { getProduct, products } from "../domain/catalog.ts";
import { stockFor } from "../domain/inventory.ts";
import { CartContext, type AddItemResult, type CartApi, type CartSelection } from "./cart-context.ts";

const STORAGE_KEY = "orris-bag";

function readStoredCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return sanitizeCart(parsed.filter(isCartLine), products);
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(readStoredCart);
  const [isOpen, setIsOpen] = useState(false);
  const linesRef = useRef(lines);

  useEffect(() => {
    linesRef.current = lines;
  }, [lines]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);

  const openCart = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeCart = useCallback(() => {
    setIsOpen(false);
  }, []);

  const addItem = useCallback((selection: CartSelection): AddItemResult => {
    const product = getProduct(selection.productId);
    if (!product) return { ok: false, reason: "unavailable" };
    const stock = stockFor(product, selection.size, selection.colourId);
    const result = addLine(linesRef.current, { ...selection, quantity: 1 }, stock);
    if (result.added === 0) return { ok: false, reason: "stock" };
    linesRef.current = result.lines;
    setLines(result.lines);
    return { ok: true };
  }, []);

  const setQuantity = useCallback((key: string, quantity: number) => {
    const line = linesRef.current.find((item) => lineKey(item) === key);
    if (!line) return;
    const product = getProduct(line.productId);
    const stock = product ? stockFor(product, line.size, line.colourId) : 0;
    const next = changeQuantity(linesRef.current, key, quantity, stock);
    linesRef.current = next;
    setLines(next);
  }, []);

  const removeItem = useCallback((key: string) => {
    const next = removeLine(linesRef.current, key);
    linesRef.current = next;
    setLines(next);
  }, []);

  const resolved = resolveCart(lines, products);
  const value: CartApi = {
    lines: resolved,
    itemCount: cartItemCount(resolved),
    subtotal: cartSubtotal(resolved),
    isOpen,
    openCart,
    closeCart,
    addItem,
    setQuantity,
    removeItem,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
