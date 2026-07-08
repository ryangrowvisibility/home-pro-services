const steps = [
  {
    n: "I.",
    tag: "The pitch",
    body: "You call the desk on (209) 250-9594 and describe the job. Whether it is one thing (a driveway) or a full punch list (gutters plus ducts plus a leaking window), we hear the whole story before quoting anything.",
  },
  {
    n: "II.",
    tag: "The walk-through",
    body: "Same-week site visit for anything beyond a straight pressure-wash. Ten minutes on the property tells us what a quote over the phone cannot — condition, access, whether the job is really the job you think it is.",
  },
  {
    n: "III.",
    tag: "The estimate",
    body: "A written quote at the door. No hourly-plus-materials math done in the driveway with a calculator. You know the number before you decide.",
  },
  {
    n: "IV.",
    tag: "The work",
    body: "Same-day for standalone work when scope permits. Multi-service days scheduled together — pressure washing before gutter cleaning, gutter work before ducts — to keep dust and runoff from undoing anything we already finished.",
  },
  {
    n: "V.",
    tag: "The walkthrough back",
    body: "Before we leave, you get a walkthrough of what was done, a photo record of anything you couldn't see (up on the roof, inside the ducts), and any red-flag items we spotted that fall outside our scope but you'll want to know about.",
  },
];

export default function Procedure() {
  return (
    <section id="procedure" className="border-b border-ink bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="mb-14 grid gap-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <span className="label text-[11px] text-red">§ D — How it runs</span>
            <h2
              className="mt-4 font-display font-black text-ink"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5.25rem)",
                lineHeight: 0.94,
                letterSpacing: "-0.03em",
              }}
            >
              A single
              <br />
              <span className="italic font-normal text-red">workflow</span>
              <br />
              from the call
              <br />
              to close-out.
            </h2>
          </div>
          <p
            className="self-end font-display text-ink-mid"
            style={{ fontSize: "1.1rem", lineHeight: 1.7, maxWidth: "50ch" }}
          >
            Five stops between the desk picking up and you signing off on the
            walkthrough. Written down so nothing about pricing, timing, or
            scope comes as a surprise on the day.
          </p>
        </div>

        <ol className="grid grid-cols-1 border-t border-ink">
          {steps.map((s) => (
            <li
              key={s.n}
              className="grid grid-cols-[auto_1fr] items-baseline gap-8 border-b border-line-soft py-10 md:grid-cols-[auto_minmax(0,0.4fr)_minmax(0,1fr)] md:gap-16"
            >
              <div className="col-span-2 flex items-baseline gap-6 md:col-span-1">
                <span
                  className="font-display italic tabular text-red"
                  style={{
                    fontSize: "clamp(3rem, 5vw, 4rem)",
                    lineHeight: 0.9,
                  }}
                >
                  {s.n}
                </span>
                <span className="label text-[10.5px] text-ink-mid md:hidden">
                  {s.tag}
                </span>
              </div>
              <h3
                className="hidden font-display font-black uppercase text-ink md:block"
                style={{
                  fontSize: "clamp(1.15rem, 1.6vw, 1.5rem)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  maxWidth: "14ch",
                }}
              >
                {s.tag}
              </h3>
              <p
                className="font-display text-ink-mid"
                style={{ fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "56ch" }}
              >
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
