const rows = [
  {
    others: "Weeks of onboarding before any insight",
    ours: "First insights inside the same session",
  },
  {
    others: "Off-the-shelf frameworks applied to your business",
    ours: "Frameworks built around the business in front of us",
  },
  {
    others: "Junior team behind the senior pitch",
    ours: "Senior consultants in the room, every hour",
  },
  {
    others: "Slide deck deliverable",
    ours: "Working brief teams actually re-open",
  },
  {
    others: "Retainer that keeps billing whether work ships or not",
    ours: "Project-scoped pricing tied to outputs",
  },
];

export default function ComparisonTable() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12">
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-0">
        {/* Headers */}
        <div className="border-b border-gray-500 bg-dark-alt px-6 py-4">
          <span className="font-mono text-xs uppercase tracking-widest text-gray-400">
            Most agencies
          </span>
        </div>
        <div className="border-b border-amber bg-dark-alt px-6 py-4">
          <span className="font-mono text-xs uppercase tracking-widest text-amber">
            The Case Lab approach
          </span>
        </div>

        {/* Rows */}
        {rows.map((r) => (
          <div key={r.others} className="contents">
            <div className="border-b border-gray-500/30 px-6 py-4 text-sm text-gray-400">
              {r.others}
            </div>
            <div className="border-b border-gray-500/30 px-6 py-4 text-sm font-semibold text-white">
              {r.ours}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
