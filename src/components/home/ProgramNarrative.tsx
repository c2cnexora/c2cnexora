export default function ProgramNarrative() {
  const points = [
    {
      title: "Industry-Simulated Environment",
      body: "Students work in sprint-based cycles with deadlines, reviews, and practical execution benchmarks.",
    },
    {
      title: "Latest Technology Coverage",
      body: "Training includes modern frontend systems, backend API architecture, and database modeling used in real teams.",
    },
    {
      title: "Mentor-Driven Growth",
      body: "Each learner receives feedback loops on quality, delivery discipline, communication, and portfolio readiness.",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-16">
      <div className="mb-5 border-b border-neutral-300 pb-4">
        <h2 className="font-serif text-3xl text-[#181818] sm:text-4xl">About C2C Nexora</h2>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-black/75 sm:text-base">
          C2C Nexora is built to bridge the gap from campus learning to corporate execution. Our first batch is currently running in a structured training period with hands-on project delivery and modern engineering standards.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {points.map((point) => (
          <article key={point.title} className="border border-black/20 bg-white p-6 shadow-sm">
            <h3 className="font-serif text-2xl text-black">{point.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-black/75">{point.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
