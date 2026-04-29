const testimonials = [
  {
    company: "Industry partner",
    quote:
      "ICOMAT has unlocked the full potential of composites — engineers can now design and produce structures with unparalleled fiber optimization.",
    author: "Engineering leadership",
  },
  {
    company: "UK combat air sector",
    quote:
      "Working alongside organisations like ICOMAT, and drawing upon their expertise in RTS, helps us maintain a leading edge for our customers.",
    author: "Senior airframe technologist",
  },
  {
    company: "Research institute",
    quote:
      "ICOMAT stands out as a true innovator — a significant leap forward in performance and design flexibility, backed by deep engineering expertise.",
    author: "Director of advanced manufacturing",
  },
  {
    company: "Production partner",
    quote:
      "Impressed with ICOMAT's first production delivery — quality parts, reliable timelines, and responsive support. A great start to our partnership.",
    author: "Supplier relationship manager",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gradient-to-br from-teal-dark to-teal-light px-6 py-32 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
        {/* Left */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
            Our customers
            <br />
            have no margin
            <br />
            for error.
          </h2>
        </div>

        {/* Right */}
        <div>
          <p className="mb-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">
            Trusted by industry leaders&nbsp;&darr;
          </p>
          <div className="flex flex-col gap-3">
            {testimonials.map((t) => (
              <div
                key={t.company}
                className="rounded-lg bg-white/10 p-6 backdrop-blur-sm"
              >
                <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                  {t.company}
                </p>
                <p className="mb-3 text-sm leading-relaxed text-white/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/70">
                  {t.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
