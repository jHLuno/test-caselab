const cards = [
  {
    label: "Manifesto",
    image: "https://picsum.photos/seed/icomat-manifesto/1200/800",
  },
  {
    label: "Industries",
    image: "https://picsum.photos/seed/icomat-industries/1200/800",
  },
];

export default function CTACards() {
  return (
    <section className="bg-light px-6 pb-32 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {cards.map((c) => (
          <a
            key={c.label}
            href="#"
            className="group relative aspect-[3/2] overflow-hidden rounded-md"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.image}
              alt={c.label}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10">
              <span className="rounded-full bg-white/15 px-8 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur-md transition-colors group-hover:bg-white/25">
                {c.label}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
