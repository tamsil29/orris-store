import type { SizeOption } from "../../domain/inventory.ts";
import { cx } from "../../lib/cx.ts";

export function SizeSelector({
  options,
  value,
  onChange,
}: {
  options: readonly SizeOption[];
  value: string | null;
  onChange: (size: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
      {options.map((option) => {
        const selected = option.size === value;
        const unavailable = option.stock <= 0;
        return (
          <button
            key={option.size}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={unavailable}
            onClick={() => onChange(option.size)}
            className={cx(
              "min-w-12 px-3 py-2 text-sm tabular-nums transition-colors",
              selected ? "bg-ink text-cream" : "border border-line text-ink hover:border-ink",
              unavailable && "cursor-not-allowed border-line text-mute line-through opacity-50",
            )}
          >
            {option.size}
          </button>
        );
      })}
    </div>
  );
}
