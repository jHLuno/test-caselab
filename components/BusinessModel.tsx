const clientBenefits = [
  {
    title: "Start small, decide later.",
    description:
      "A single Diagnostic is a complete deliverable on its own. No long-term retainer, no commitment to anything until the brief is on the table.",
  },
  {
    title: "Senior-led, every hour.",
    description:
      "The same senior consultants who run the Diagnostic stay attached through any follow-on track. No silent handoff to a junior team.",
  },
  {
    title: "Pay for the work that ships.",
    description:
      "Project-scoped pricing tied to specific outputs &mdash; not month-after-month retainer drift while strategy gets &ldquo;refined&rdquo;.",
  },
];

export default function BusinessModel() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12" id="company">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-widest text-gray-500">
          Engagement model
        </p>
        <h2 className="mb-16 max-w-xl text-3xl font-bold leading-tight md:text-5xl">
          Diagnostic first.
          <br />
          Everything else is optional.
        </h2>

        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left: description */}
          <div className="space-y-4 text-sm leading-relaxed text-gray-400 md:text-base">
            <p>
              Most engagements with Case Lab open the same way: a structured
              two-hour Diagnostic with the management team, followed a few days
              later by a written brief covering pains, growth points,
              hypotheses, and priorities.
            </p>
            <p>
              From there, anything else &mdash; strategy work, brand and
              positioning, quantitative or qualitative research, expert-network
              deployments &mdash; is opt-in, scoped to the brief, and priced per
              project. We&rsquo;d rather earn each next step than auto-renew it.
            </p>
          </div>

          {/* Right: client benefits */}
          <div>
            <p className="mb-6 text-sm font-semibold text-white">
              What that means in practice:
            </p>
            <div className="space-y-6">
              {clientBenefits.map((b) => (
                <div key={b.title}>
                  <h4 className="font-semibold text-white">{b.title}</h4>
                  <p
                    className="mt-1 text-sm text-gray-400"
                    dangerouslySetInnerHTML={{ __html: b.description }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
