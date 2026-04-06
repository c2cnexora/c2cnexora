export default function Spotlight() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-8 sm:px-10 lg:px-16">
      <div className="grid gap-6 border border-black/20 bg-white p-6 md:grid-cols-[1fr_2fr] md:p-8">
        <div className="border-r-0 border-black/10 pr-0 md:border-r md:pr-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/60">Spotlight</p>
          <h2 className="mt-2 font-serif text-3xl text-black">Intern of the Week</h2>
          <p className="mt-3 text-sm text-black/70">
            Existing students are currently in active training and using the internal app for attendance, tasks, and progress tracking.
          </p>
        </div>
        <blockquote className="text-lg leading-relaxed text-[#252525] sm:text-xl">
          "Raghu completed every sprint with outstanding clarity, quality, and consistency. A model of reliable execution at C2C Nexora."
        </blockquote>
      </div>
    </section>
  );
}
