const features = [
  {
    icon: (
      <svg
        className="h-7 w-7 text-gray-700"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 12c3-6 15-6 18 0M3 12c3 6 15 6 18 0M6 12c2-3 10-3 12 0M6 12c2 3 10 3 12 0"
        />
      </svg>
    ),
    title: "Steered composites",
    description:
      "The only process that steers fibers freely, unlocking designs no one else can make.",
  },
  {
    icon: (
      <svg
        className="h-7 w-7 text-gray-700"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v18M5 9l7-6 7 6M5 9v10a2 2 0 002 2h10a2 2 0 002-2V9"
        />
      </svg>
    ),
    title: "Lighter structures",
    description:
      "Up to 65% weight savings with equal or higher strength.",
  },
  {
    icon: (
      <svg
        className="h-7 w-7 text-gray-700"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 12l4 4L19 6"
        />
      </svg>
    ),
    title: "Zero defects",
    description: "Perfect parts every time. No compromises.",
  },
  {
    icon: (
      <svg
        className="h-7 w-7 text-gray-700"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 3l-9 12h7l-1 6 9-12h-7z"
        />
      </svg>
    ),
    title: "Faster designs",
    description:
      "10× faster than traditional methods. Preforms in minutes, parts in hours.",
  },
  {
    icon: (
      <svg
        className="h-7 w-7 text-gray-700"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 8a4 4 0 014-4h8a4 4 0 014 4v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8zm6 4h4"
        />
      </svg>
    ),
    title: "Integrated partner",
    description:
      "From design to production, everything under one roof — one partner instead of many.",
  },
];

export default function TechFeatures() {
  return (
    <section className="bg-light px-6 py-32 text-gray-700 lg:px-12" id="tech">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-16 text-center text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
          Unlocking radically more
          <br />
          efficient structures.
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          {/* First card is dark */}
          <div className="flex flex-col justify-between rounded-md bg-dark-card p-8 text-white md:row-span-2">
            <div>
              <h3 className="text-lg font-bold">A new way to Build</h3>
              <p className="mt-2 text-sm text-gray-400">
                What sets ICOMAT apart
              </p>
            </div>
            <a
              href="#solutions"
              className="mt-12 inline-flex items-center gap-2 self-start font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white hover:underline"
            >
              Learn more <span aria-hidden>→</span>
            </a>
          </div>

          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-md bg-light-card p-8"
            >
              <div className="mb-6">{f.icon}</div>
              <h3 className="mb-2 text-base font-bold text-gray-700">
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-500">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
