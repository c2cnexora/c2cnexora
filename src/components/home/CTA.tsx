import { useNavigate } from "react-router-dom";

export default function CTA() {
  const navigate = useNavigate();

  return (
    <section className="border-t border-black/20 bg-gradient-to-r from-[#141414] via-[#1f1f1f] to-[#141414] px-6 py-10 text-white sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[2fr_1fr] md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">C2C Nexora Membership</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Start Your Next Chapter</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Explore our public website for complete program details. Existing students can use login for portal access, and interested students can apply for the upcoming batch.
          </p>
          <p className="mt-4 text-sm text-white/80">
            Contact: <span className="font-semibold text-white">nexora.c2c.team@outlook.com</span>
          </p>
        </div>
        <div className="grid gap-3 md:justify-self-end">
          <button
            onClick={() => navigate("/login")}
            className="w-full border border-white bg-white px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:bg-transparent hover:text-white md:w-auto"
          >
            Candidate Login
          </button>
          <button
            onClick={() => navigate("/apply-next-batch")}
            className="w-full border border-white/40 bg-transparent px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-black md:w-auto"
          >
            Apply Next Batch
          </button>
        </div>
      </div>
    </section>
  );
}
