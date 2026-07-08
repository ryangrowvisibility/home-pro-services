export default function PullQuote() {
  return (
    <section
      aria-label="hero pull quote"
      className="border-b border-ink bg-cream-deep"
    >
      <div className="mx-auto max-w-[1240px] px-6 py-24 md:px-10 md:py-32">
        <div className="label mb-10 flex items-center gap-4 text-[10.5px] text-red">
          <span>§ B — On the record</span>
          <span className="h-px flex-1 bg-ink/40" />
          <span className="tabular text-ink-mid">Yelp &middot; verified 5.0</span>
        </div>

        <figure className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,0.15fr)_minmax(0,1fr)] md:gap-10">
          <div className="hidden md:block">
            <span
              className="font-display italic text-red"
              style={{ fontSize: "8rem", lineHeight: 0.7 }}
              aria-hidden="true"
            >
              &ldquo;
            </span>
          </div>
          <blockquote>
            <p
              className="font-display text-ink"
              style={{
                fontSize: "clamp(1.75rem, 4.5vw, 3.75rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              A homeowner had water coming through a downstairs window.
              Home Pro identified and resolved the issue. Extremely
              satisfied with the service.
            </p>
            <figcaption className="mt-10 grid gap-4 border-t border-ink pt-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-baseline">
              <div>
                <span className="label text-[11px] text-red">
                  Filed by
                </span>
                <div
                  className="mt-1 font-body font-medium text-ink"
                  style={{ fontSize: "1rem" }}
                >
                  A Central Valley homeowner, via Yelp
                </div>
              </div>
              <div className="label text-[10.5px] text-ink-mid tabular">
                Category: Window &middot; water intrusion
              </div>
            </figcaption>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
