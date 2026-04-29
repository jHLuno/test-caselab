const cards = [
  {
    title: "Diagnostics",
    description:
      "Two-hour structured deep-dive into the business and its marketing. Outputs a written brief.",
    seed: "diagnostic",
  },
  {
    title: "Strategy & Brand",
    description:
      "Positioning, brand, and communications work that runs off the brief &mdash; not a separate kickoff.",
    seed: "strategy",
  },
  {
    title: "Research & Experts",
    description:
      "Quantitative and qualitative research and an on-demand expert network deployed when the brief calls for it.",
    seed: "research",
  },
];

export default function Solutions() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12" id="solutions">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-3xl font-bold md:text-5xl">
          What we do
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.title} className="group overflow-hidden rounded-xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://picsum.photos/seed/${c.seed}/640/480`}
                  alt={c.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {c.title}
              </h3>
              <p
                className="mt-2 text-sm leading-relaxed text-gray-400"
                dangerouslySetInnerHTML={{ __html: c.description }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
