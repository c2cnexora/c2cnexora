export default function HomeFAQ() {
  const faqs = [
    {
      q: "Who can apply for C2C Nexora?",
      a: "Students and recent graduates who can commit to daily sessions, project execution, and deadline-based workflows.",
    },
    {
      q: "Will I get immediate portal access after applying?",
      a: "No. Application is an interest submission. Selected candidates receive official communication and login access.",
    },
    {
      q: "What is different in this program?",
      a: "The focus is practical execution: frontend, backend, database work, mentor reviews, and company-like discipline.",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-16">
      <div className="rounded-2xl border border-black/20 bg-[#111] p-6 text-white sm:p-8">
        <div className="mb-5 border-b border-white/20 pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">Selection Info</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl">How Enrollment Works</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {faqs.map((item) => (
            <article key={item.q} className="rounded-xl border border-white/20 bg-white/[0.06] p-5">
              <h3 className="font-serif text-xl text-white">{item.q}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
