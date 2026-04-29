const benefits = [
  {
    title: "Faster timelines",
    description:
      "10x faster production via streamlined workflows, only possible with our proprietary process.",
  },
  {
    title: "Scale-as-you-go",
    description:
      "With automation, no defects, no delays, no excuses. Scale from prototype to full production.",
  },
  {
    title: "Zero waste design",
    description:
      "Optimized material usage and fiber placement that eliminates excess and maximizes performance.",
  },
];

export default function KeyBenefits() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
        {benefits.map((b) => (
          <div key={b.title}>
            <h3 className="mb-3 text-lg font-semibold text-white">
              {b.title}
            </h3>
            <p className="text-sm leading-relaxed text-gray-400">
              {b.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
