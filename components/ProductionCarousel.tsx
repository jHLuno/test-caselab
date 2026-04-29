"use client";

const steps = [
  { num: "01", label: "End-to-End Digital Thread", seed: "digital" },
  { num: "02", label: "Material Preparation & Storage", seed: "material" },
  { num: "03", label: "Tooling Production", seed: "tooling" },
  { num: "04", label: "Advanced Tape Laying", seed: "tape" },
  { num: "05", label: "Curing & Forming", seed: "curing" },
  { num: "06", label: "Inspection & QA", seed: "inspection" },
  { num: "07", label: "Finishing & Painting", seed: "painting" },
];

export default function ProductionCarousel() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12">
      <h2 className="mx-auto mb-16 max-w-6xl text-3xl font-bold md:text-5xl">
        End-to-end <em className="not-italic text-gray-400">production</em>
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
