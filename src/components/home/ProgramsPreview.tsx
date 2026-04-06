export default function ProgramsPreview() {
  const journey = [
    {
      phase: "Phase 01",
      title: "Foundation And Discipline",
      detail:
        "Students begin with daily standups, planning routines, and coding standards to build professional execution habits from day one.",
    },
    {
      phase: "Phase 02",
      title: "Hands-On Product Work",
      detail:
        "The first batch now works on frontend, backend, and database tasks in guided sprints, with mentor reviews and deadline-based delivery.",
    },
    {
      phase: "Phase 03",
      title: "Industry-Ready Progress",
      detail:
        "Learners are trained on current technologies, communication, and problem-solving so they can transition from training mode to company expectations.",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-16">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-300 pb-4">
        <h2 className="font-serif text-3xl text-[#181818] sm:text-4xl">Training Blueprint</h2>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/60">First Batch In Progress</p>
      </div>

      <div className="rounded-2xl border border-black/20 bg-[#f8f2e6] p-5 sm:p-6">
        <div className="grid gap-5 md:grid-cols-[150px_1fr] md:gap-6">
          <div className="border-b border-black/20 pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/60">Journey Flow</p>
            <p className="mt-2 text-sm leading-relaxed text-black/70">Structured progression from discipline to delivery and industry readiness.</p>
          </div>

          <div className="space-y-5">
            {journey.map((item, idx) => (
              <article key={item.title} className="relative pl-8">
                <span className="absolute left-0 top-1 h-4 w-4 rounded-full border-2 border-black bg-[#f8f2e6]" />
                {idx < journey.length - 1 ? <span className="absolute left-[7px] top-6 h-[calc(100%-8px)] w-px bg-black/20" /> : null}
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/60">{item.phase}</p>
                <h3 className="mt-1 font-serif text-2xl leading-tight text-black">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
