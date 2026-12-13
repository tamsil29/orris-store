import { Link } from "react-router-dom";
import { useCart } from "../../state/cart-context.ts";

export function SiteHeader() {
  const { itemCount, openCart } = useCart();
  const countLabel = `${itemCount} ${itemCount === 1 ? "piece" : "pieces"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="relative mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 md:h-16 md:px-8">
        <Link to="/" className="font-serif text-[1.85rem] leading-none tracking-[0.12em] text-ink" aria-label="Orris, home">
          Orris
        </Link>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex" aria-label="Primary">
          <Link to="/#the-edit" className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink/80 hover:text-ink">
            The edit
          </Link>
          <Link
            to="/#collections"
            className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink/80 hover:text-ink"
          >
            Collections
          </Link>
        </nav>
        <button
          type="button"
          onClick={openCart}
          className="text-[0.68rem] font-medium uppercase tracking-[0.18em]"
          aria-label={`Open bag, ${countLabel}`}
        >
          Bag
          <span className="ml-1.5 tabular-nums text-mute">({itemCount})</span>
        </button>
      </div>
      <nav className="flex justify-center gap-8 border-t border-line px-5 py-2.5 md:hidden" aria-label="Primary">
        <Link to="/#the-edit" className="text-[0.68rem] font-medium uppercase tracking-[0.18em]">
          The edit
        </Link>
        <Link to="/#collections" className="text-[0.68rem] font-medium uppercase tracking-[0.18em]">
          Collections
        </Link>
      </nav>
    </header>
  );
}
