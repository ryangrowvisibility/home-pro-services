export default function Contact() {
  return (
    <section id="contact" className="border-b border-ink bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="mb-14 flex items-baseline gap-4 border-b border-ink pb-4">
          <span className="label text-[11px] text-red">§ G — The desk</span>
          <span className="h-px flex-1 bg-line" />
          <span className="label text-[10.5px] text-ink-mid tabular">
            One line, one voice
          </span>
        </div>

        <div className="grid grid-cols-1 gap-14 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-20">
          <div>
            <p
              className="font-display italic text-red"
              style={{ fontSize: "clamp(1.4rem, 2vw, 1.85rem)", lineHeight: 1.2 }}
            >
              File the story. Or just place the call.
            </p>
            <a
              href="tel:+12092509594"
              className="press group mt-6 block font-display font-black text-ink hover:text-red"
              style={{
                fontSize: "clamp(3rem, 9vw, 8rem)",
                lineHeight: 0.9,
                letterSpacing: "-0.045em",
              }}
            >
              (209)
              <br />
              250-9594
            </a>
            <p
              className="mt-10 font-display text-ink-mid"
              style={{ fontSize: "1.075rem", lineHeight: 1.7, maxWidth: "48ch" }}
            >
              We answer during business hours and return calls after hours.
              Same-week walk-throughs for multi-service jobs; same-day work
              possible for standalone pressure-washing when the calendar
              cooperates.
            </p>
          </div>

          <aside className="border-2 border-ink bg-cream p-8 md:p-10">
            <div className="label border-b border-ink pb-3 text-[11px] text-ink">
              Contact card &nbsp;·&nbsp; Home Pro Services
            </div>
            <dl className="mt-6 grid gap-8">
              <div>
                <dt className="label text-[10.5px] text-red">Desk</dt>
                <dd
                  className="mt-2 font-display font-bold text-ink tabular"
                  style={{ fontSize: "1.25rem" }}
                >
                  (209) 250-9594
                </dd>
              </div>
              <div>
                <dt className="label text-[10.5px] text-red">Serves</dt>
                <dd
                  className="mt-2 font-display text-ink"
                  style={{ fontSize: "0.9375rem", lineHeight: 1.7 }}
                >
                  Sacramento · Turlock · Modesto · Central Valley 99
                  corridor. Outlying towns considered case-by-case.
                </dd>
              </div>
              <div>
                <dt className="label text-[10.5px] text-red">Beats covered</dt>
                <dd
                  className="mt-2 font-display text-ink"
                  style={{ fontSize: "0.9375rem", lineHeight: 1.7 }}
                >
                  Pressure washing · gutter cleaning · gutter repair · air-duct
                  cleaning · window-leak diagnostics
                </dd>
              </div>
              <div>
                <dt className="label text-[10.5px] text-red">Estimates</dt>
                <dd
                  className="mt-2 font-display text-ink"
                  style={{ fontSize: "0.9375rem", lineHeight: 1.7 }}
                >
                  Written · in-person walkthrough · no charge
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
