const services = [
  {
    dept: "A1",
    kicker: "The exteriors beat",
    title: "Pressure washing",
    body: "Driveways with a decade of tire and oil, siding with mildew streaks up the north side, patios that have gone flat gray under two summers of Central Valley dust. We use appropriate PSI for the surface — a stucco wall is not a concrete slab — and we stage the work so overspray does not blast dirt into freshly-cleaned areas.",
    detail: [
      "Concrete driveways and walkways",
      "Vinyl and stucco siding",
      "Fencing, patios, decks",
      "Roof rinse-downs (not high-pressure — that voids shingle warranties)",
    ],
  },
  {
    dept: "A2",
    kicker: "The rain beat",
    title: "Gutter cleaning",
    body: "Two visits a year is the honest answer for most Central Valley homes with mature trees: one after leaf-drop, one before winter storms. We pull out debris by hand or blower depending on volume, flush the runs, verify downspout flow, and photograph any red-flag conditions we spot — separations, standing water, hidden roof damage.",
    detail: [
      "Full manual debris removal",
      "Downspout flush and clear",
      "Photographed condition report",
      "Recurring schedule available",
    ],
  },
  {
    dept: "A3",
    kicker: "The repair beat",
    title: "Gutter repair",
    body: "Sagging runs re-hung, separated joints resealed, downspouts re-secured, splash blocks and extensions replaced. When a section is beyond patching — bent, corroded, or the wrong pitch to begin with — we say so instead of resealing a system that will fail again in six months.",
    detail: [
      "Reseal and re-hang",
      "Downspout tie-ins",
      "End caps and miters",
      "Honest repair-vs-replace verdict",
    ],
  },
  {
    dept: "A4",
    kicker: "The interior-air beat",
    title: "Air-duct cleaning",
    body: "Residential HVAC ducts — supply and return — plus the plenum, blower housing, and evaporator coil when access allows. Central Valley dust and pollen bake into cold-air runs over years; a proper cleaning meaningfully changes what the return grille pulls out of the room the day after.",
    detail: [
      "All supply and return runs",
      "Plenum and blower housing",
      "Register and grille cleaning",
      "Photo documentation before and after",
    ],
  },
  {
    dept: "A5",
    kicker: "The moisture beat",
    title: "Window leak diagnostics & repair",
    body: "Water getting through a window is rarely the window itself. It is usually a caulking failure, a sill flashing that was never installed, a stucco expansion crack, or an interior condensation issue mistaken for a leak. We diagnose before we quote a repair, and we tell you honestly if the fix belongs with a general contractor instead of us.",
    detail: [
      "Diagnostic walkthrough (no charge on repair scope)",
      "Interior + exterior inspection",
      "Caulking and flashing repair",
      "Referral to a GC when scope exceeds ours",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="border-b border-ink bg-paper py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="mb-16 flex items-baseline gap-4 border-b border-ink pb-4">
          <span className="label text-[11px] text-red">§ C — The sections</span>
          <span className="h-px flex-1 bg-line" />
          <span className="label text-[10.5px] text-ink-mid tabular">
            Five departments
          </span>
        </div>

        <div className="grid grid-cols-1 gap-16 md:gap-20">
          {services.map((s, i) => (
            <article
              key={s.dept}
              className="grid grid-cols-1 gap-8 border-b border-line-soft pb-16 last:border-b-0 last:pb-0 md:grid-cols-[minmax(0,0.32fr)_minmax(0,1.2fr)_minmax(0,0.55fr)] md:gap-12"
            >
              <div>
                <span
                  className="font-display italic tabular text-red"
                  style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 1 }}
                >
                  {s.dept}
                </span>
                <div className="label mt-2 text-[10.5px] text-ink-mid">
                  {s.kicker}
                </div>
              </div>
              <div>
                <h3
                  className="font-display font-black text-ink"
                  style={{
                    fontSize: "clamp(2rem, 4vw, 3.25rem)",
                    lineHeight: 1.02,
                    letterSpacing: "-0.025em",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  className="mt-6 font-display text-ink-mid"
                  style={{
                    fontSize: "1.075rem",
                    lineHeight: 1.7,
                    maxWidth: "56ch",
                  }}
                >
                  {s.body}
                </p>
              </div>
              <ul className="border-l-2 border-red pl-6">
                <li className="label mb-3 text-[10px] text-red">
                  What&rsquo;s covered
                </li>
                {s.detail.map((d) => (
                  <li
                    key={d}
                    className="mb-2 font-body text-ink-mid"
                    style={{ fontSize: "0.9375rem", lineHeight: 1.55 }}
                  >
                    &mdash; {d}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
