export default function Cover() {
  return (
    <section id="top" className="border-b border-ink">
      <div className="mx-auto max-w-[1240px] px-6 pt-14 pb-16 md:px-10 md:pt-20 md:pb-24">
        <div className="rise flex items-center gap-4 border-b border-line-soft pb-4">
          <span className="label text-[10px] text-ink-mid tabular">
            Front page &middot; No. 01
          </span>
          <span className="h-px flex-1 bg-line-soft" />
          <span className="label text-[10px] text-ink-mid tabular">
            Central Valley Edition
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-14">
          <div className="rise rise-1">
            <p
              className="font-display italic text-red"
              style={{
                fontSize: "clamp(1.5rem, 2.5vw, 2.15rem)",
                lineHeight: 1.05,
              }}
            >
              Filed from Sacramento —
            </p>
            <h1
              className="mt-4 font-display font-black text-ink"
              style={{
                fontSize: "clamp(3rem, 8.5vw, 8rem)",
                lineHeight: 0.92,
                letterSpacing: "-0.035em",
              }}
            >
              A Central Valley
              <br />
              home-services
              <br />
              <span className="italic font-normal text-red">
                paper of record.
              </span>
            </h1>

            <div className="mt-10 grid gap-8 border-t border-ink pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-14">
              <p
                className="font-display text-ink-mid"
                style={{
                  fontSize: "clamp(1.05rem, 1.35vw, 1.25rem)",
                  lineHeight: 1.55,
                  maxWidth: "58ch",
                }}
              >
                Home Pro Services covers five beats: pressure washing, gutter
                cleaning, gutter repair, air-duct cleaning, and window-leak
                diagnostics. One phone number, one crew, and a working knowledge
                of what actually breaks on a Central Valley house between
                August heat and February storms.
              </p>
              <div className="flex flex-col items-start gap-3 md:items-end">
                <a
                  href="tel:+12092509594"
                  className="press inline-flex items-center gap-3 border-2 border-red bg-red px-6 py-3.5 font-label text-[13px] font-bold uppercase tracking-[0.14em] text-cream hover:bg-red-strong"
                >
                  Call the desk
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#services"
                  className="font-label text-[12px] font-medium uppercase tracking-[0.14em] text-ink-mid underline underline-offset-4 hover:text-red"
                >
                  Or read the sections ↓
                </a>
              </div>
            </div>
          </div>

          {/* Right column: five beats index */}
          <aside className="rise rise-2 border border-ink bg-paper p-6 md:p-8">
            <div className="label flex items-baseline justify-between border-b border-ink pb-3 text-[10.5px] text-ink">
              <span>Today&rsquo;s beats</span>
              <span className="tabular">5</span>
            </div>
            <ol className="mt-6 flex flex-col divide-y divide-line-soft">
              {[
                ["A1", "Pressure washing", "Driveways &middot; siding &middot; concrete"],
                ["A2", "Gutter cleaning", "Leaf &middot; needle &middot; debris removal"],
                ["A3", "Gutter repair", "Sealing, re-hanging, downspout tie-ins"],
                ["A4", "Air-duct cleaning", "Residential HVAC ductwork"],
                ["A5", "Window-leak repair", "Diagnosing and sealing intrusions"],
              ].map(([n, t, d]) => (
                <li
                  key={n}
                  className="flex items-baseline gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <span className="label tabular w-8 text-[11px] text-red">
                    {n}
                  </span>
                  <div>
                    <div
                      className="font-display font-bold text-ink"
                      style={{ fontSize: "1.05rem", lineHeight: 1.2 }}
                    >
                      {t}
                    </div>
                    <div
                      className="font-body text-ink-mute"
                      style={{ fontSize: "0.8125rem", lineHeight: 1.5 }}
                      dangerouslySetInnerHTML={{ __html: d }}
                    />
                  </div>
                </li>
              ))}
            </ol>
            <div className="label mt-6 flex items-center justify-between border-t border-line-soft pt-3 text-[10px] text-ink-mid">
              <span>Rating</span>
              <span className="tabular">5.0 &sdot; verified</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
