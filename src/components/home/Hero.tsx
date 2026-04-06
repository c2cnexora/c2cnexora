import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden border-b border-neutral-300 bg-gradient-to-br from-[#f8f3e8] via-[#efe8d8] to-[#dcd4c3] px-4 py-10 sm:px-8 sm:py-12 lg:px-16 lg:py-14">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-10">
        <div>
          <p className="mb-4 inline-flex items-center border border-black/20 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-black/80 sm:text-xs sm:tracking-[0.24em]">
            C2C Nexora Editorial
          </p>
          <h1 className="font-serif text-3xl leading-tight text-[#151515] sm:text-4xl lg:text-6xl">
            C2C Nexora
            <span className="block font-sans text-sm font-medium uppercase tracking-[0.16em] text-[#45413a] sm:text-base sm:tracking-[0.24em] lg:text-lg lg:tracking-[0.35em]">
              Industry Journal For Future-Ready Talent
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#2f2b24] sm:mt-6 sm:text-base lg:text-lg">
            C2C Nexora is currently running its first batch in a real industry training environment where students execute frontend, backend, and database workflows with mentor-led accountability.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <button
              onClick={() => navigate("/apply-next-batch")}
              className="w-full border border-black bg-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-transparent hover:text-black sm:w-auto sm:tracking-[0.16em]"
            >
              Apply Next Batch
            </button>
            <button
              onClick={() => navigate("/login")}
              className="w-full border border-black/40 bg-white/80 px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-white sm:w-auto sm:tracking-[0.16em]"
            >
             Candidate Login
            </button>
          </div>
        </div>

        <div className="grid gap-3 border border-black/20 bg-white/80 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-black/10 pb-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/70">Edition Highlights</p>
            <p className="text-xs font-medium text-black/60">This Week</p>
          </div>
          <div className="space-y-3 text-sm text-[#222]">
            <p className="border-l-2 border-black pl-3 leading-relaxed">Live project tracks designed with current hiring expectations in mind.</p>
            <p className="border-l-2 border-black pl-3 leading-relaxed">Mentor-led performance feedback built for consistent growth.</p>
            <p className="border-l-2 border-black pl-3 leading-relaxed">Structured pathways from first task to portfolio-ready output.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
