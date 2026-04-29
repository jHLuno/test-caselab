"use client";

const steps = [
  {
    num: "01",
    label: "End-to-End Digital Thread",
    sub: "(Structural & Production Optimisation)",
    seed: "rts-digital",
  },
  {
    num: "02",
    label: "Material Slitting & Storage",
    sub: "",
    seed: "rts-material",
  },
  {
    num: "03",
    label: "Tooling Production",
    sub: "(Metallic, Composite)",
    seed: "rts-tooling",
  },
  {
    num: "04",
    label: "Most Advanced Tape Laying Capability in the World",
    sub: "",
    seed: "rts-tape",
  },
  {
    num: "05",
    label: "Curing",
    sub: "(Autoclaves, Presses, Hot Drape Forming)",
    seed: "rts-curing",
  },
  { num: "06", label: "Inspection", sub: "", seed: "rts-inspection" },
  { num: "07", label: "Painting", sub: "", seed: "rts-paint" },
];

export default function ProductionCarousel() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12">
      <h2 className="mx-auto mb-16 max-w-6xl text-3xl font-bold tracking-tight md:text-5xl">
        End-to-end production
      </h2>

      <div className="scrollbar-hide flex gap-6 overflow-x-auto pb-4 lg:pl-[max(2rem,calc((100vw-72rem)/2))]">
        {steps.map((s) => (
          <div key={s.num} className="flex-none w-72 md:w-80">
            <span className="block font-mono text-2xl font-light text-gray-500">
              {s.num}
            </span>
            <div className="mt-2 mb-3 h-px w-full bg-gray-500/40" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-dark-alt">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://picsum.photos/seed/${s.seed}/640/480`}
                alt={s.label}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase leading-snug tracking-[0.14em] text-gray-300">
              {s.label}
            </p>
            {s.sub && (
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-gray-500">
                {s.sub}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
