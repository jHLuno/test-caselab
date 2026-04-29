const cards = [
  {
    label: "The Method",
    image: "https://picsum.photos/seed/cl-method/960/640",
    href: "#tech",
  },
  {
    label: "Book a Diagnostic",
    image: "https://picsum.photos/seed/cl-book/960/640",
    href: "#contact",
  },
];

export default function CTACards() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {cards.map((c) => (
          <a
            key={c.label}
            href={c.href}
            className="group relative aspect-[3/2] overflow-hidden rounded-xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.image}
              alt={c.label}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="rounded-full bg-white/20 px-8 py-3 font-mono text-sm uppercase tracking-widest text-white backdrop-blur-sm transition-colors group-hover:bg-white/30">
                {c.label}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
