import { Link } from "react-router-dom";
import { editorialImage, heroImage } from "../../data/editorial.ts";
import { houseCount, pieceCount } from "../../domain/catalog.ts";
import { quietControlClass, solidControlClass } from "../ui/controls.ts";
import { Eyebrow } from "../ui/Eyebrow.tsx";
import { FashionImage } from "../ui/FashionImage.tsx";

export function Hero() {
  return (
    <section className="grid lg:grid-cols-2">
      <div className="order-2 flex flex-col justify-between px-5 py-10 md:px-10 lg:order-1 lg:min-h-[calc(100svh-6.5rem)] lg:py-14 lg:pl-8">
        <Eyebrow>Autumn / Winter 2026</Eyebrow>
        <div className="max-w-xl py-10 lg:py-0">
          <h1 className="font-serif text-6xl leading-[0.88] tracking-tight text-balance md:text-7xl lg:text-[5.6rem]">
            The winter
            <span className="block italic">edit.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/80 md:text-lg">
            Tailoring, coats, knitwear, and evening pieces from eight houses. Chosen for the days you wear a piece, not the day you photograph it.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link to="/#the-edit" className={solidControlClass}>
              Shop the edit
            </Link>
            <Link to="/#collections" className={quietControlClass}>
              Collections
            </Link>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-4 border-t border-line pt-6">
          <div>
            <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-mute">Pieces</dt>
            <dd className="mt-1 font-serif text-3xl tabular-nums">{pieceCount()}</dd>
          </div>
          <div>
            <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-mute">Houses</dt>
            <dd className="mt-1 font-serif text-3xl tabular-nums">{houseCount()}</dd>
          </div>
          <div>
            <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-mute">Atelier</dt>
            <dd className="mt-1 font-serif text-3xl">NY</dd>
          </div>
        </dl>
      </div>
      <figure className="relative order-1 min-h-[78vw] bg-sand sm:min-h-[32rem] lg:order-2 lg:min-h-full">
        <FashionImage
          image={heroImage}
          priority
          heightRatio={1.35}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
        />
      </figure>
    </section>
  );
}

export function EditorialBand() {
  return (
    <section className="relative min-h-[22rem] overflow-hidden bg-sand md:min-h-[28rem]">
      <FashionImage
        image={editorialImage}
        heightRatio={0.7}
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/35" />
      <p className="relative flex min-h-[22rem] max-w-3xl items-end px-5 py-10 font-serif text-4xl leading-tight text-cream md:min-h-[28rem] md:px-8 md:text-6xl">
        Wool, silk, calf, and cashmere. Kept because they get better when they are worn.
      </p>
    </section>
  );
}
