const rows = [
  { others: "Costly, fragmented supply chains", ours: "Unified production system" },
  { others: "Slow, limited throughput", ours: "Automated high-rate production" },
  { others: "Unreliable scaling", ours: "Scalable from day one" },
];

export default function ComparisonTable() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-md border border-gray-500/20">
        <div className="grid grid-cols-2 gap-0">
          {/* Headers */}
          <div className="bg-dark-alt px-6 py-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
              Others
            </span>
          </div>
          <div className="bg-dark-alt px-6 py-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber">
              The Icomat Way
            </span>
          </div>

          {/* Rows */}
          {rows.map((r, idx) => (
            <div key={r.others} className="contents">
              <div
                className={`px-6 py-5 text-sm text-gray-400 ${
                  idx < rows.length - 1
                    ? "border-b border-gray-500/20"
                    : ""
                }`}
              >
                {r.others}
              </div>
              <div
                className={`px-6 py-5 text-sm font-semibold text-white ${
                  idx < rows.length - 1
                    ? "border-b border-gray-500/20"
                    : ""
                } border-l border-gray-500/20`}
              >
                {r.ours}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
