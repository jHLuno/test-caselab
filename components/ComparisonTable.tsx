const rows = [
  { others: "Costly, fragmented supply chains", ours: "Unified production system" },
  { others: "Slow, limited throughput", ours: "Automated high-rate production" },
  { others: "Unreliable scaling", ours: "Scalable from day one" },
  { others: "Quality inconsistencies", ours: "Zero-defect output" },
  { others: "Multiple vendor handoffs", ours: "Single integrated process" },
];

export default function ComparisonTable() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12">
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-0">
        {/* Headers */}
        <div className="border-b border-gray-500 bg-dark-alt px-6 py-4">
          <span className="font-mono text-xs uppercase tracking-widest text-gray-400">
            Others
          </span>
        </div>
        <div className="border-b border-amber bg-dark-alt px-6 py-4">
          <span className="font-mono text-xs uppercase tracking-widest text-amber">
            The Case Lab Way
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
