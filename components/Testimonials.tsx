const testimonials = [
  {
    company: "Apex Aerospace",
    quote:
      "A groundbreaking manufacturing process. Engineers can now design and produce composite structures with unparalleled optimization.",
    author: "Jane Doe, VP Engineering",
  },
  {
    company: "Titan Defence",
    quote:
      "Working alongside organizations like Case Lab and drawing upon their expertise helps us to ensure we maintain that edge for our customers.",
    author: "John Smith, Head of Airframe Technology",
  },
  {
    company: "Nova Research Institute",
    quote:
      "This technology represents a significant leap forward in performance and design flexibility. We've been impressed not only by the capabilities but also by the engineering depth.",
    author: "Dr. Alex Chen, Director",
  },
  {
    company: "Meridian Corp",
    quote:
      "Impressed with the first production delivery: quality parts, reliable timelines, and responsive support. A great start to our partnership.",
    author: "Sam Rivera, Supplier Relationship Manager",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gradient-to-br from-teal-dark to-teal-light px-6 py-24 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        {/* Left */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">
            Our customers have no margin for error.
          </h2>
        </div>

        {/* Right */}
        <div>
          <p className="mb-6 text-sm font-medium uppercase tracking-widest text-gray-300">
            Trusted by industry leaders&nbsp;&darr;
          </p>
          <div className="flex flex-col gap-4">
            {testimonials.map((t) => (
              <div
                key={t.company}
                className="rounded-xl bg-white/10 p-6 backdrop-blur-sm"
              >
                <p className="mb-1 font-mono text-xs font-bold uppercase tracking-widest text-white">
                  {t.company}
                </p>
                <p className="mb-3 text-sm leading-relaxed text-white/80">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="font-mono text-xs uppercase tracking-wider text-gray-300">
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
