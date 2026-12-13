import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { FashionImage } from "../ui/FashionImage.tsx";
import { formatMoney, shippingNote } from "../../domain/format.ts";
import { useCart } from "../../state/cart-context.ts";

export function CartDrawer() {
  const { lines, itemCount, subtotal, isOpen, closeCart, setQuantity, removeItem } = useCart();
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    previouslyFocused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeCart();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = [
        ...panelRef.current.querySelectorAll<HTMLElement>("button, [href], input, select, textarea"),
      ].filter((node) => !node.hasAttribute("disabled"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused.current?.focus();
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const note = shippingNote(subtotal);
  const pieceLabel = `${itemCount} ${itemCount === 1 ? "piece" : "pieces"}`;

  return createPortal(
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 bg-ink/40 animate-[fade-in_200ms_ease-out]"
        aria-label="Close bag"
        onClick={closeCart}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-md animate-[bag-in_320ms_ease-out] flex-col bg-cream shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-5">
          <div>
            <h2 id="bag-title" className="font-serif text-3xl leading-none">
              Bag
            </h2>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-mute">{pieceLabel}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            className="text-[0.68rem] uppercase tracking-[0.18em]"
          >
            Close
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center px-5">
            <p className="font-serif text-3xl">Your bag is empty.</p>
            <Link to="/#the-edit" onClick={closeCart} className="mt-6 text-[0.68rem] uppercase tracking-[0.18em] underline underline-offset-4">
              Browse the edit
            </Link>
          </div>
        ) : (
          <ul className="flex-1 space-y-6 overflow-y-auto px-5 py-6">
            {lines.map((line) => (
              <li key={line.key} className="flex gap-4">
                <Link
                  to={`/products/${line.productId}`}
                  onClick={closeCart}
                  className="relative block h-28 w-20 shrink-0 overflow-hidden bg-sand"
                >
                  <FashionImage
                    image={line.image}
                    alt=""
                    sizes="80px"
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <p className="text-[0.68rem] uppercase tracking-[0.16em] text-mute">{line.brand}</p>
                  <Link to={`/products/${line.productId}`} onClick={closeCart} className="mt-1 block font-serif text-xl leading-tight">
                    {line.name}
                  </Link>
                  <p className="mt-1 text-sm text-mute">
                    {line.colourName} · {line.size}
                  </p>
                  <p className="mt-2 text-sm tabular-nums">
                    {formatMoney(line.lineTotal)}
                    {line.quantity > 1 ? (
                      <span className="text-mute"> · {formatMoney(line.unitPrice)} each</span>
                    ) : null}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center border border-line">
                      <button
                        type="button"
                        className="h-8 w-8 text-lg leading-none disabled:text-mute"
                        aria-label={`Decrease quantity of ${line.name}`}
                        disabled={line.quantity <= 1}
                        onClick={() => setQuantity(line.key, line.quantity - 1)}
                      >
                        –
                      </button>
                      <span className="w-6 text-center text-sm tabular-nums">{line.quantity}</span>
                      <button
                        type="button"
                        className="h-8 w-8 text-lg leading-none disabled:text-mute"
                        aria-label={`Increase quantity of ${line.name}`}
                        disabled={line.quantity >= line.stock}
                        onClick={() => setQuantity(line.key, line.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(line.key)}
                      className="text-[0.68rem] uppercase tracking-[0.16em] text-mute hover:text-ink"
                    >
                      Remove
                    </button>
                  </div>
                  {line.stock <= 3 ? (
                    <p className="mt-2 text-xs text-clay">
                      {line.stock === 1 ? "Only one left." : `Only ${line.stock} left.`}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}

        {lines.length > 0 ? (
          <div className="border-t border-line px-5 py-5">
            <div className="flex items-baseline justify-between">
              <p className="text-[0.68rem] uppercase tracking-[0.18em]">Subtotal</p>
              <p className="font-serif text-3xl tabular-nums">{formatMoney(subtotal)}</p>
            </div>
            {note ? <p className="mt-2 text-sm text-mute">{note}</p> : null}
            <button type="button" onClick={closeCart} className="mt-5 text-[0.68rem] uppercase tracking-[0.18em] underline underline-offset-4">
              Continue browsing
            </button>
          </div>
        ) : null}
      </aside>
    </div>,
    document.body,
  );
}
