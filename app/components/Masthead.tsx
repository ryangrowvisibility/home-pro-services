export default function Masthead() {
  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="masthead-rule mt-3" />
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-4">
          <div className="label hidden text-[10.5px] text-ink-mid tabular md:block">
            VOL. XXVI · No. 07
          </div>
          <a
            href="#top"
            className="text-center"
            aria-label="Home Pro Services"
          >
            <div
              className="font-display font-black italic text-red"
              style={{
                fontSize: "clamp(1.25rem, 2vw, 1.6rem)",
                lineHeight: 1,
              }}
            >
              The
            </div>
            <div
              className="font-display font-black uppercase text-ink"
              style={{
                fontSize: "clamp(1.5rem, 2.75vw, 2.1rem)",
                lineHeight: 1,
                letterSpacing: "-0.02em",
              }}
            >
              Home Pro Bulletin
            </div>
          </a>
          <a
            href="tel:+12092509594"
            className="press hidden rounded-none border border-ink bg-ink px-4 py-2 font-label text-[12px] font-semibold text-cream hover:bg-red hover:border-red md:inline-block tabular"
          >
            (209) 250-9594
          </a>
        </div>
        <div className="masthead-rule" />
        <nav
          aria-label="primary"
          className="hidden items-center justify-between py-2 md:flex"
        >
          <div className="label text-[10.5px] text-ink-mid tabular">
            Central Valley · CA
          </div>
          <ul className="flex items-center gap-6">
            {[
              ["#lede", "The paper"],
              ["#services", "Sections"],
              ["#procedure", "How it runs"],
              ["#coverage", "Coverage"],
              ["#faq", "Q & A"],
              ["#contact", "Call"],
            ].map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="font-label text-[11px] font-medium uppercase tracking-[0.16em] text-ink-mid hover:text-red"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="label text-[10.5px] text-ink-mid tabular">
            One dollar &mdash; or free online
          </div>
        </nav>
        <div className="border-b border-ink" />
      </div>
    </header>
  );
}
