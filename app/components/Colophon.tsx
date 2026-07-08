export default function Colophon() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-[1240px] px-6 py-14 md:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <div
              className="font-display font-black italic text-red"
              style={{ fontSize: "1.25rem", lineHeight: 1 }}
            >
              The
            </div>
            <div
              className="font-display font-black uppercase text-cream"
              style={{
                fontSize: "1.65rem",
                lineHeight: 1,
                letterSpacing: "-0.02em",
              }}
            >
              Home Pro Bulletin
            </div>
            <p
              className="mt-5 max-w-md font-display text-cream/70"
              style={{ fontSize: "0.9375rem", lineHeight: 1.7 }}
            >
              A Central Valley home-services outfit doing pressure washing,
              gutter cleaning and repair, air-duct cleaning, and window-leak
              diagnostics. One phone number, one crew, five beats.
            </p>
          </div>
          <div>
            <div className="label mb-4 text-[10px] text-cream/50">Call</div>
            <ul
              className="grid gap-2 font-display text-cream"
              style={{ fontSize: "1rem" }}
            >
              <li>
                <a href="tel:+12092509594" className="hover:text-red tabular">
                  (209) 250-9594
                </a>
              </li>
              <li className="text-cream/70">Sacramento · Turlock · Modesto</li>
              <li className="text-cream/70">Central Valley, California</li>
            </ul>
          </div>
          <div>
            <div className="label mb-4 text-[10px] text-cream/50">Sections</div>
            <ul
              className="grid gap-2 font-display text-cream/80"
              style={{ fontSize: "0.9375rem" }}
            >
              <li>
                <a href="#lede" className="hover:text-red">
                  The lede
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-red">
                  The five sections
                </a>
              </li>
              <li>
                <a href="#procedure" className="hover:text-red">
                  How a job runs
                </a>
              </li>
              <li>
                <a href="#coverage" className="hover:text-red">
                  Coverage map
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-red">
                  Reader Q &amp; A
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="masthead-rule mt-14 border-cream" style={{ borderTopColor: "var(--cream)", borderBottomColor: "var(--cream)" }} />
        <div className="mt-4 flex flex-col justify-between gap-2 md:flex-row md:items-center">
          <p className="label text-[10px] text-cream/60">
            © 2026 Home Pro Services &nbsp;·&nbsp; all rights reserved
          </p>
          <p className="label tabular text-[10px] text-cream/50">
            Vol. XXVI &sdot; No. 07 &sdot; Central Valley edition
          </p>
        </div>
      </div>
    </footer>
  );
}
