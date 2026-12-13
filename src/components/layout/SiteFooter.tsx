export function SiteFooter() {
  return (
    <footer className="mt-8 bg-ink text-cream">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 md:grid-cols-4 md:px-8 md:py-16">
        <div>
          <p className="font-serif text-4xl tracking-[0.08em]">Orris</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/75">
            A private edit of tailoring, knitwear, leather, and evening clothes from eight houses.
          </p>
        </div>
        <div>
          <h2 className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-cream/55">Visit</h2>
          <p className="mt-4 text-sm leading-relaxed text-cream/80">
            14 Mercer Street
            <br />
            New York, NY 10013
          </p>
          <p className="mt-3 text-sm text-cream/80">Tuesday–Saturday, 11–6</p>
        </div>
        <div>
          <h2 className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-cream/55">Client care</h2>
          <p className="mt-4 text-sm leading-relaxed text-cream/80">Complimentary shipping on orders over $250.</p>
          <p className="mt-3 text-sm leading-relaxed text-cream/80">Unworn returns within 14 days.</p>
          <p className="mt-3 text-sm text-cream/80">studio@orris.example</p>
        </div>
        <div>
          <h2 className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-cream/55">The house</h2>
          <p className="mt-4 text-sm leading-relaxed text-cream/80">
            Pieces are chosen for cloth, cut, and how they age. Prices are listed in US dollars.
          </p>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 border-t border-white/10 px-5 py-5 text-[0.68rem] uppercase tracking-[0.16em] text-cream/50 md:flex-row md:justify-between md:px-8">
        <p>© 2026 Orris</p>
        <p>New York</p>
      </div>
    </footer>
  );
}
