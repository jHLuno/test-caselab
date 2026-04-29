"use client";

const steps = [
  { num: "01", label: "Pre-read & Business Framing", seed: "framing" },
  { num: "02", label: "Two-Hour Diagnostic Session", seed: "session" },
  { num: "03", label: "Pain & Growth-Point Mapping", seed: "mapping" },
  { num: "04", label: "Hypotheses & Priorities", seed: "hypotheses" },
  { num: "05", label: "Working Brief Delivered", seed: "brief" },
  { num: "06", label: "Strategy Track (Optional)", seed: "strategy" },
  { num: "07", label: "Research & Expert Deployment", seed: "experts" },
];

export default function ProductionCarousel() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12">
      <h2 className="mx-auto mb-16 max-w-6xl text-3xl font-bold md:text-5xl">
        How an engagement{" "}
        <em className="not-italic text-gray-400">runs.</em>
      </h2>

      <div className="scrollbar-hide flex gap-6 overflow-x-auto pb-4">
        {steps.map((s) => (
          <div key={s.num} className="flex-none w-72 md:w-80">
            <span className="mb-2 block font-mono text-2xl text-gray-500">
              {s.num}
            </span>
            <div className="mb-1 h-px w-full bg-gray-500" />
            <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-lg bg-dark-alt">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://picsum.photos/seed/${s.seed}/640/480`}
                alt={s.label}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-gray-400">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
