const cards = [
  {
    title: "Automated high-speed production",
    seed: "automation",
  },
  {
    title: "From design to parts",
    seed: "design",
  },
  {
    title: "Tailored to your needs",
    seed: "tailored",
  },
];

export default function Solutions() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12" id="solutions">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-3xl font-bold md:text-5xl">
          The Case Lab Solution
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
              <p className="mt-4 text-sm font-medium text-gray-300">
                {c.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
