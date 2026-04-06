export default function DailyBrief() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section className="border-y border-black/20 bg-[#111] px-6 py-4 text-[#f6efe0] sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] sm:text-sm">
        <span className="border border-white/30 px-2 py-1">Daily Brief</span>
        <span className="text-white/70">{today}</span>
        <span className="hidden text-white/40 sm:inline">|</span>
        <span>Explore Programs</span>
        <span className="text-white/40">•</span>
        <span>Build Portfolio Projects</span>
        <span className="text-white/40">•</span>
        <span>Become Industry Ready</span>
      </div>
    </section>
  );
}
