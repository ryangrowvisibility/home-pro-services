const primary = [
  { city: "Sacramento", note: "Full metro" },
  { city: "Turlock", note: "Full metro" },
  { city: "Modesto", note: "Full metro" },
];

const secondary = [
  "Stockton",
  "Merced",
  "Manteca",
  "Lodi",
  "Elk Grove",
  "Ceres",
  "Ripon",
  "Riverbank",
  "Oakdale",
  "Atwater",
];

export default function Coverage() {
  return (
    <section id="coverage" className="border-b border-ink bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="mb-14 flex items-baseline gap-4 border-b border-ink pb-4">
          <span className="label text-[11px] text-red">§ E — Coverage</span>
          <span className="h-px flex-1 bg-line" />
          <span className="label text-[10.5px] text-ink-mid tabular">
            Two anchor markets · 10 secondary
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)] md:gap-16">
          <div>
            <h2
              className="font-display font-black text-ink"
              style={{
                fontSize: "clamp(2.25rem, 5.5vw, 4.75rem)",
                lineHeight: 0.94,
                letterSpacing: "-0.03em",
              }}
            >
              Where the truck
              <br />
              <span className="italic font-normal text-red">files from.</span>
            </h2>
            <p
              className="mt-8 font-display text-ink-mid"
              style={{ fontSize: "1.075rem", lineHeight: 1.7, maxWidth: "48ch" }}
            >
              Anchored between Sacramento and Turlock, servicing the north-south
              spine of the Central Valley. Anything on the 99 corridor is on
              a working route; outlying towns are taken case-by-case when the
              day&rsquo;s schedule permits.
            </p>
          </div>

          <div>
            <div>
              <div className="label text-[10.5px] text-red">
                Anchor markets
              </div>
              <ul className="mt-4 divide-y divide-line-soft border-t border-b border-ink">
                {primary.map((p) => (
                  <li
                    key={p.city}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span
                      className="font-display font-bold text-ink"
                      style={{ fontSize: "clamp(1.15rem, 1.75vw, 1.65rem)", lineHeight: 1.15 }}
                    >
                      {p.city}
                    </span>
                    <span className="label text-[10.5px] text-ink-mid">
                      {p.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <div className="label text-[10.5px] text-red">
                Also serving
              </div>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {secondary.map((s) => (
                  <li
                    key={s}
                    className="font-display text-ink-mid"
                    style={{ fontSize: "1.05rem" }}
                  >
                    {s}
                    <span className="text-line" aria-hidden="true">
                      &nbsp;·
                    </span>
                  </li>
                ))}
              </ul>
              <p
                className="mt-6 font-body text-ink-mute"
                style={{ fontSize: "0.875rem", lineHeight: 1.7 }}
              >
                Outside these markets? Call anyway. Central Valley towns not
                on this list are routed as the calendar allows, sometimes
                same-week if the crew is already in the area.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
