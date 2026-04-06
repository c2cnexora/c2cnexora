import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/authService";
import { c2cNexoraLogo, registerBrandImage } from "../../assets/brand";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      setError("Please complete all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await registerUser({ name, email, password });
      navigate("/login", {
        replace: true,
        state: { registered: true, email },
      });
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f4efe4] px-4 py-6 sm:px-6 sm:py-8 lg:px-16 lg:py-10">

      <section className="mx-auto grid w-full max-w-6xl overflow-hidden border border-black/20 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.12)] lg:grid-cols-[1fr_1.1fr]">
        <div className="bg-[#f9f4e8] p-6 sm:p-8 lg:p-12">
          <div className="mb-8 border-b border-black/20 pb-4">
            <img src={c2cNexoraLogo} alt="C2C Nexora" className="mb-4 h-8 w-auto sm:h-10" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/60">Member Registration</p>
            <h1 className="mt-2 font-serif text-2xl text-[#161616] sm:text-3xl">Create Account</h1>
          </div>

          <form className="space-y-5" onSubmit={handleRegister}>
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-semibold uppercase tracking-[0.16em] text-black/70">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your full name"
                className="w-full border border-black/25 bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-black"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.16em] text-black/70">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full border border-black/25 bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-black"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-xs font-semibold uppercase tracking-[0.16em] text-black/70">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Create a password"
                className="w-full border border-black/25 bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-black"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="confirm-password" className="text-xs font-semibold uppercase tracking-[0.16em] text-black/70">
                Confirm Password
              </label>
              <input
                id="confirm-password"
                type="password"
                placeholder="Re-enter your password"
                className="w-full border border-black/25 bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-black"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            {error ? <p className="border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full border border-black bg-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-transparent hover:text-black disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Creating Account..." : "Join C2C Nexora"}
            </button>

            <p className="text-sm text-black/70">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-black underline underline-offset-2">
                Sign in
              </Link>
            </p>
          </form>
        </div>

        <div className="relative bg-gradient-to-br from-[#121212] via-[#1d1d1d] to-[#0f0f0f] p-6 text-white sm:p-8 lg:p-12">
          <img src={c2cNexoraLogo} alt="C2C Nexora logo" className="hidden h-12 w-auto rounded-sm bg-[#f4efe4] p-1 sm:block" />
          <p className="mt-0 inline-flex border border-white/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/85 sm:mt-4 sm:text-xs sm:tracking-[0.22em]">
            C2C Nexora Onboarding
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:mt-6 sm:text-4xl lg:text-5xl">
            Start Strong
            <span className="mt-2 block font-sans text-xs font-medium uppercase tracking-[0.18em] text-white/70 sm:mt-3 sm:text-sm sm:tracking-[0.28em] lg:text-base">
              Build Skills With Industry Context
            </span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
            Create your account and enter a structured ecosystem built for practical learning, professional discipline, and measurable career progress.
          </p>

          <div className="mt-10 space-y-3 text-sm text-white/85">
            <p className="border-l-2 border-white/70 pl-3">Skill-first curriculum</p>
            <p className="border-l-2 border-white/70 pl-3">Project-driven growth cycles</p>
            <p className="border-l-2 border-white/70 pl-3">Career-aligned performance tracking</p>
          </div>

          <img src={registerBrandImage} alt="C2C Nexora register editorial visual" className="mt-6 hidden w-full rounded-xl border border-white/20 sm:block" />
        </div>
      </section>
    </main>
  );
}
