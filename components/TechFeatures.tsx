const features = [
  {
    icon: (
      <svg
        className="h-8 w-8 text-gray-700"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 8.25V6z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 018.25 20.25H6A2.25 2.25 0 013.75 18v-2.25z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25A2.25 2.25 0 0113.5 8.25V6z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25a2.25 2.25 0 01-2.25-2.25v-2.25z"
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
        className="h-8 w-8 text-gray-700"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971z"
        />
      </svg>
    ),
    title: "Lighter structures",
    description:
      "Up to 65% weight savings with equal or higher strength compared to traditional methods.",
  },
  {
    icon: (
      <svg
        className="h-8 w-8 text-gray-700"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
        />
      </svg>
    ),
    title: "Faster production",
    description:
      "Automated high-rate production that delivers parts at speeds traditional methods cannot match.",
  },
];

export default function TechFeatures() {
  return (
    <section className="bg-light px-6 py-32 text-gray-700 lg:px-12" id="tech">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-16 text-center text-3xl font-bold md:text-5xl">
          Unlocking radically more{" "}
          <em className="not-italic text-gray-500">efficient structures.</em>
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* First card is dark */}
          <div className="flex flex-col justify-between rounded-xl bg-dark-card p-8 text-white">
            <div>
              <h3 className="text-lg font-bold">A new way to Build</h3>
              <p className="mt-2 text-sm text-gray-400">
                What sets Case Lab apart
              </p>
            </div>
            <a
              href="#solutions"
              className="mt-8 text-sm font-medium text-white hover:underline"
            >
              Learn more &rarr;
            </a>
          </div>

          {features.slice(0, 2).map((f) => (
            <div
              key={f.title}
              className="rounded-xl bg-light-card p-8"
            >
              <div className="mb-6">{f.icon}</div>
              <h3 className="mb-2 text-lg font-bold text-gray-700">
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
