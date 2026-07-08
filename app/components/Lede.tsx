export default function Lede() {
  return (
    <section id="lede" className="border-b border-ink bg-paper">
      <div className="mx-auto max-w-[1240px] px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,0.5fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-14">
          <div>
            <span className="label text-[10.5px] text-red">
              § A — The lede
            </span>
            <h2
              className="mt-5 font-display font-black text-ink"
              style={{
                fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)",
                lineHeight: 0.98,
                letterSpacing: "-0.02em",
              }}
            >
              What this
              <br />
              paper
              <br />
              <span className="italic text-red">covers.</span>
            </h2>
          </div>

          <div>
            <p
              className="dropcap font-display text-ink"
              style={{
                fontSize: "clamp(1.125rem, 1.35vw, 1.25rem)",
                lineHeight: 1.6,
              }}
            >
              Home Pro Services is a Central Valley home-maintenance outfit
              that operates on the same shape a small-town paper does: a
              handful of beats, one number to call, and the same person
              picking up the phone each time. If a Sacramento roof is
              shedding leaves into full gutters, if a Turlock driveway has
              a decade of tire and oil ground into the concrete, if a
              downstairs window is leaking after the first winter
              storm — those are the stories we run.
            </p>
          </div>

          <div className="font-body text-ink-mid" style={{ fontSize: "1rem", lineHeight: 1.75 }}>
            <p className="mb-5">
              The service list is deliberately narrow. Pressure washing,
              gutter cleaning, gutter repair, air-duct cleaning, and
              window-leak diagnostics — five things done well is more
              defensible than eleven things done adequately, and it
              matches the tools that already ride in the truck.
            </p>
            <p>
              The audience is Central Valley homeowners with a maintenance
              backlog: the family that hasn&rsquo;t had the ducts cleaned
              since move-in, the landlord with a triplex&rsquo;s worth of
              gutters full of pine, the couple whose bathroom vent is
              venting into an attic instead of outdoors. We show up, quote
              on the spot, and close out the punch list on the same
              afternoon whenever the scope allows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
