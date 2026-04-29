const testimonials = [
  {
    company: "Consumer Brand · Almaty",
    quote:
      "We went into the session with three competing narratives and walked out with one &mdash; backed by the actual mechanics of the business, not a frameworks slide.",
    author: "Founder",
  },
  {
    company: "Growth-Stage SaaS · CIS",
    quote:
      "The questions were the deliverable. By the end of the second hour our team was aligned on what we actually sell and to whom.",
    author: "Head of Marketing",
  },
  {
    company: "Local Market Leader · Kazakhstan",
    quote:
      "It read less like a consulting engagement and more like an audit run by people who&rsquo;ve sat in our seat. The brief is still on the wall in our office.",
    author: "Commercial Director",
  },
  {
    company: "B2B Challenger · Central Asia",
    quote:
      "A working document, not a pitch deck. Three months in, the team is still iterating against it.",
    author: "CEO",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gradient-to-br from-teal-dark to-teal-light px-6 py-24 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        {/* Left */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">
            We work with teams that need a sharper view of their own business.
          </h2>
        </div>

        {/* Right */}
        <div>
          <p className="mb-6 text-sm font-medium uppercase tracking-widest text-gray-300">
            Trusted by category-shaping companies&nbsp;&darr;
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
                <p
                  className="mb-3 text-sm leading-relaxed text-white/80"
                  dangerouslySetInnerHTML={{ __html: `&ldquo;${t.quote}&rdquo;` }}
                />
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
