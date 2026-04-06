type StoryCard = {
  title: string;
  summary: string;
  technologies: string[];
  project: string;
  outcome: string;
};

export default function Featured() {
  const cards: StoryCard[] = [
    {
      title: "First Batch Delivery Rhythm",
      summary:
        "Current students are in active training with daily execution, mentor checkpoints, and deadline-based sprint submissions.",
      technologies: ["Agile Sprinting", "Code Review", "Daily Tracking"],
      project: "Attendance, Task, And Progress Workflow Execution",
      outcome: "Students build consistency, delivery discipline, and team communication standards.",
    },
    {
      title: "Technology Stack In Training",
      summary:
        "The program trains learners on modern frontend, backend, and database engineering in one connected workflow.",
      technologies: ["React", "Node.js", "MongoDB"],
      project: "Full-Stack Internship Management Platform",
      outcome: "Learners gain practical exposure to production-like development pipelines.",
    },
    {
      title: "Next Batch Onboarding Path",
      summary:
        "Interested candidates apply through the public form, and selected profiles receive official communication for portal access.",
      technologies: ["Application Screening", "Mentor Evaluation", "Structured Onboarding"],
      project: "Candidate Intake And Approval Pipeline",
      outcome: "Clear and standard enrollment process without confusion in login access.",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-16">
      <div className="mb-4 flex items-end justify-between gap-3 border-b border-neutral-300 pb-3">
        <h2 className="font-serif text-3xl text-[#181818] sm:text-4xl">Featured Stories</h2>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/60">C2C Nexora Desk</p>
      </div>

      <div className="grid gap-3">
        {cards.map((card) => (
          <article
            key={card.title}
            className="grid gap-4 rounded-2xl border border-black/20 bg-white p-5 sm:p-6 lg:grid-cols-[1.2fr_1fr]"
          >
            <div>
              <h3 className="font-serif text-2xl leading-tight text-black sm:text-3xl">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/75 sm:text-base">{card.summary}</p>

              <div className="mt-3 flex flex-wrap gap-2">
                {card.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-black/20 bg-[#f8f2e6] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-black/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-black/15 bg-[#f8f2e6] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/60">Real-Time Project</p>
              <p className="mt-2 font-serif text-xl leading-tight text-black">{card.project}</p>
              <p className="mt-3 text-sm leading-relaxed text-black/75">{card.outcome}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
