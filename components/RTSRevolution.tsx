export default function RTSRevolution() {
  return (
    <section className="bg-light px-6 py-32 text-gray-700 lg:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Decorative dot grid above headline */}
        <div className="mb-12 hidden grid-cols-12 gap-x-16 gap-y-10 md:grid">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="block h-1 w-1 rounded-full bg-gray-700/30"
            />
          ))}
        </div>

        <h2 className="text-center text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
          ICOMAT invented RTS.
          <br />
          Rapid Tow Shearing.
        </h2>

        <div className="mx-auto mt-24 grid max-w-5xl gap-10 md:grid-cols-2">
          <h3 className="text-base font-semibold text-gray-700">
            The RTS Revolution
          </h3>
          <div className="space-y-4 text-sm leading-relaxed text-gray-600 md:text-base">
            <p>
              For 50 years, composites were limited to straight lines. Our
              patented RTS process removes that constraint. Fibers can now flow
              along curves to build lighter, stronger, more efficient parts.
            </p>
            <a
              href="#tech"
              className="inline-flex items-center gap-1 border-b border-gray-700 pb-0.5 font-semibold text-gray-700 transition-colors hover:text-gray-500"
            >
              Explore our technology
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        {/* Comparison cards */}
        <div className="mt-20 grid gap-6 md:grid-cols-[1fr_2fr]">
          <ComparisonCard
            label="Conventional / Straight Fiber Composites"
            tag="Before RTS"
            seed="straight-fiber"
            tone="muted"
          />
          <ComparisonCard
            label="RTS / Steered Fiber Composites"
            tag="RTS Design"
            seed="rts-steered"
            tone="active"
          />
        </div>

        {/* Stats line */}
        <div className="mt-16 flex flex-col items-center gap-4 text-center md:flex-row md:justify-center md:gap-12">
          <p className="text-2xl font-bold text-gray-700 md:text-4xl">
            Up to 65% lighter,
            <br className="md:hidden" /> 10× faster production
          </p>
        </div>

        {/* Pill tags */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {["At scale", "Zero defects", "10× faster"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-gray-700/30 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComparisonCard({
  label,
  tag,
  seed,
  tone,
}: {
  label: string;
  tag: string;
  seed: string;
  tone: "muted" | "active";
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-md border ${
        tone === "active"
          ? "border-gray-700/50 bg-light-card"
          : "border-gray-700/20 bg-white"
      }`}
    >
      <div className="flex items-center justify-between gap-6 border-b border-gray-700/15 px-5 py-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-500">
          {label}
        </p>
        <span className="rounded-full border border-gray-700/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-gray-700">
          {tag}
        </span>
      </div>
      <div className="aspect-[16/9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://picsum.photos/seed/${seed}/1200/700`}
          alt={label}
          className={`h-full w-full object-cover ${
            tone === "muted" ? "opacity-70 grayscale" : ""
          }`}
        />
      </div>
    </div>
  );
}
