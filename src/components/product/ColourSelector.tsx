import type { ColourChoice } from "../../hooks/useProductSelection.ts";
import { cx } from "../../lib/cx.ts";

function isLight(hex: string): boolean {
  const value = hex.replace("#", "");
  const red = Number.parseInt(value.slice(0, 2), 16);
  const green = Number.parseInt(value.slice(2, 4), 16);
  const blue = Number.parseInt(value.slice(4, 6), 16);
  return (red * 299 + green * 587 + blue * 114) / 1000 > 186;
}

export function ColourSelector({
  colours,
  value,
  onChange,
}: {
  colours: readonly ColourChoice[];
  value: string;
  onChange: (colourId: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Colour">
      {colours.map(({ colour, available }) => {
        const selected = colour.id === value;
        return (
          <button
            key={colour.id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={`${colour.name}${available ? "" : ", out of stock"}`}
            onClick={() => onChange(colour.id)}
            className={cx(
              "relative h-8 w-8 rounded-full",
              selected ? "ring-2 ring-ink ring-offset-2 ring-offset-paper" : "ring-1 ring-black/15",
            )}
            style={{ backgroundColor: colour.hex }}
          >
            {isLight(colour.hex) && !selected ? <span className="absolute inset-0 rounded-full ring-1 ring-black/20" /> : null}
            {!available ? (
              <span className="pointer-events-none absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-mute" />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
