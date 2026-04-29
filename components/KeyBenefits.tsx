const benefits = [
  {
    title: "Senior people, every session",
    description:
      "You sit with senior consultants the whole way. No translation layer between the room where decisions get made and the room where work gets done.",
  },
  {
    title: "A working brief, not a deck",
    description:
      "The Diagnostic ends with a structured brief your team can actually use the next day. We optimise for documents that get re-opened, not slides that get archived.",
  },
  {
    title: "An expert bench on call",
    description:
      "Researchers, analysts, copywriters, brand strategists &mdash; vetted ahead of time and deployed only when the brief calls for them. You pay for the work, not the retainer.",
  },
];

export default function KeyBenefits() {
  return (
    <section className="bg-dark px-6 py-24 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
        {benefits.map((b) => (
          <div key={b.title}>
            <h3 className="mb-3 text-lg font-semibold text-white">
              {b.title}
            </h3>
            <p className="text-sm leading-relaxed text-gray-400">
              {b.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
