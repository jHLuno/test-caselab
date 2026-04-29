const clientBenefits = [
  {
    title: "No CapEx.",
    description:
      "Scale without upfront investment. We own the system. You receive the output.",
  },
  {
    title: "Fully integrated system.",
    description:
      "Software, machines, and production under one roof. No vendors. No handoffs. No risk.",
  },
  {
    title: "Scalable from day one.",
    description:
      "Expands from prototype to full scale production, rapidly and without limits.",
  },
];

export default function BusinessModel() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12" id="company">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-widest text-gray-500">
          Business model
        </p>
        <h2 className="mb-16 max-w-xl text-3xl font-bold leading-tight md:text-5xl">
          We don&rsquo;t sell machines.
          <br />
          We unlock a new way to build.
        </h2>

        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left: description */}
          <div className="space-y-4 text-sm leading-relaxed text-gray-400 md:text-base">
            <p>
              Our proprietary system unites design software, materials
              engineering, and automated production into one integrated process.
            </p>
            <p>
              It is tailored to the needs of each customer. We can supply
              preforms or finished parts and can set up production lines near our
              clients for high-volume output.
            </p>
          </div>

          {/* Right: client benefits */}
          <div>
            <p className="mb-6 text-sm font-semibold text-white">
              For our clients, this means:
            </p>
            <div className="space-y-6">
              {clientBenefits.map((b) => (
                <div key={b.title}>
                  <h4 className="font-semibold text-white">{b.title}</h4>
                  <p className="mt-1 text-sm text-gray-400">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
