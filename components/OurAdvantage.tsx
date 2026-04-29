const benefits = [
  {
    title: "Better products",
    description:
      "Steering unlocks unprecedented freedom that delivers the lightest, strongest parts possible.",
  },
  {
    title: "Faster timelines",
    description:
      "10× faster production via forming workflows, only possible with steering.",
  },
  {
    title: "Scale-as-you-go",
    description:
      "With automation, no defects, no delays, no excuses.",
  },
];

export default function OurAdvantage() {
  return (
    <section className="bg-dark px-6 py-32 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-gray-500">
          Our advantage
        </p>
        <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
          Unlocking innovation for all.
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="space-y-4 text-base leading-relaxed text-gray-400">
            <p>
              We built the only fully integrated system in the world that
              produces steered fiber composites, defect-free and at industrial
              scale.
            </p>
            <p>
              Our proprietary hardware, software, and production facilities work
              as one end-to-end platform.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:grid-cols-1">
            {benefits.map((b) => (
              <div key={b.title} className="border-t border-gray-500/30 pt-4">
                <h3 className="mb-2 text-base font-semibold text-white">
                  {b.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
