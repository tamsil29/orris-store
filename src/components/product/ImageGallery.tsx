import { useState } from "react";
import type { ProductImage } from "../../types/product.ts";
import { FashionImage } from "../ui/FashionImage.tsx";
import { cx } from "../../lib/cx.ts";

export function ImageGallery({ images }: { images: readonly ProductImage[] }) {
  const [index, setIndex] = useState(0);
  const active = images[index] ?? images[0];
  if (!active) return null;

  function show(next: number) {
    const count = images.length;
    setIndex((next + count) % count);
  }

  const several = images.length > 1;

  return (
    <div className={several ? "lg:grid lg:grid-cols-[4.75rem_minmax(0,1fr)] lg:gap-4" : undefined}>
      {several ? (
      <div className="order-2 mt-3 flex gap-2 overflow-x-auto lg:order-1 lg:mt-0 lg:flex-col">
        {images.map((image, imageIndex) => {
          const selected = imageIndex === index;
          return (
            <button
              key={image.photoId}
              type="button"
              aria-label={`Show image ${imageIndex + 1} of ${images.length}`}
              aria-current={selected ? "true" : undefined}
              onClick={() => setIndex(imageIndex)}
              className={cx(
                "relative h-20 w-16 shrink-0 overflow-hidden bg-sand lg:h-24 lg:w-full",
                selected ? "ring-1 ring-ink" : "opacity-70 hover:opacity-100",
              )}
            >
              <FashionImage image={image} alt="" sizes="96px" className="h-full w-full object-cover" />
            </button>
          );
        })}
      </div>
      ) : null}
      <div
        className="relative order-1 aspect-[3/4] overflow-hidden bg-sand"
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Product images"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") show(index + 1);
          if (event.key === "ArrowLeft") show(index - 1);
        }}
      >
        <FashionImage
          image={active}
          sizes="(min-width: 1024px) 46vw, 100vw"
          priority
          className="h-full w-full object-cover"
        />
        {several ? (
          <div className="absolute inset-x-0 bottom-4 flex justify-between px-4">
            <button
              type="button"
              onClick={() => show(index - 1)}
              className="bg-cream/85 px-3 py-2 text-[0.68rem] uppercase tracking-[0.16em]"
              aria-label="Previous image"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => show(index + 1)}
              className="bg-cream/85 px-3 py-2 text-[0.68rem] uppercase tracking-[0.16em]"
              aria-label="Next image"
            >
              Next
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
