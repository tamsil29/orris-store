import { useEffect, useState } from "react";
import { colourIsAvailable, initialSelection, purchaseIntent, sizeOptions } from "../domain/inventory.ts";
import type { Colour, Product } from "../types/product.ts";
import { useCart } from "../state/cart-context.ts";

export interface ColourChoice {
  colour: Colour;
  available: boolean;
}

export function useProductSelection(product: Product) {
  const initial = initialSelection(product);
  const [colourId, setColourId] = useState(initial.colourId);
  const [size, setSize] = useState<string | null>(initial.size);
  const [added, setAdded] = useState(false);
  const { addItem, openCart, lines } = useCart();

  useEffect(() => {
    if (!added) return undefined;
    const timer = window.setTimeout(() => setAdded(false), 1600);
    return () => window.clearTimeout(timer);
  }, [added]);

  const colour = product.colours.find((item) => item.id === colourId) ?? product.colours[0];
  if (!colour) {
    throw new Error(`${product.id} has no colours`);
  }

  const quantityInBag =
    lines.find((line) => line.productId === product.id && line.size === size && line.colourId === colourId)
      ?.quantity ?? 0;

  const intent = purchaseIntent(product, colourId, size, quantityInBag);

  function add() {
    if (!intent.enabled || !size) return;
    const result = addItem({ productId: product.id, size, colourId });
    if (result.ok) {
      setAdded(true);
      openCart();
    }
  }

  const colours: ColourChoice[] = product.colours.map((item) => ({
    colour: item,
    available: colourIsAvailable(product, item.id),
  }));

  return {
    colour,
    colourId,
    setColourId,
    size,
    setSize,
    sizes: sizeOptions(product, colourId),
    colours,
    intent,
    added,
    add,
  };
}

export type ProductSelection = ReturnType<typeof useProductSelection>;
