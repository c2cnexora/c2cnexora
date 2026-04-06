import { FormEvent, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { loginUser } from "../../services/authService";
import { c2cNexoraLogo, loginBrandImage } from "../../assets/brand";

type LoginLocationState = {
  registered?: boolean;
  email?: string;
  from?: string;
  message?: string;
};

export default function Login() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const locationState = (location.state as LoginLocationState) || {};
  const role = searchParams.get("role");
  const showQuickAccess = import.meta.env.DEV || import.meta.env.VITE_ENABLE_QUICK_ACCESS === "true";
  const adminTestEmail = import.meta.env.VITE_TEST_ADMIN_EMAIL || "";
  const studentTestEmail = import.meta.env.VITE_TEST_STUDENT_EMAIL || "";
  const rolePrefillEmail = role === "admin" ? adminTestEmail : role === "student" ? studentTestEmail : "";
  const [email, setEmail] = useState(locationState.email || rolePrefillEmail || "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleQuickAccess = (roleType: "admin" | "student") => {
    const quickEmail =
      roleType === "admin"
        ? adminTestEmail || "admin-test@c2cnexora.local"
        : studentTestEmail || "student-test@c2cnexora.local";

    // Minimal valid payload for local route guards (no exp -> treated as valid in current auth helper).
    localStorage.setItem("token", "testtoken.e30.signature");
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: roleType === "admin" ? "Admin Test User" : "Student Test User",
        email: quickEmail,
        role: roleType,
      })
    );

    setError("");
    navigate("/dashboard", { replace: true });
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const executeLogin = async (allowRetry: boolean) => {
        try {
          return await loginUser({ email, password });
        } catch (err: any) {
          const isTransient = !err?.response || err?.response?.status >= 500;
          if (allowRetry && isTransient) {
            await new Promise((resolve) => setTimeout(resolve, 700));
            return executeLogin(false);
          }
          throw err;
        }
      };

      const res = await executeLogin(true);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate(locationState.from || "/dashboard", { replace: true });
    } catch (err: any) {
      if (!err?.response || err?.response?.status >= 500) {
        setError("Server or DB is temporarily unavailable. Please retry in a few seconds.");
      } else {
        setError(err.response?.data?.message || "Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f4efe4] px-4 py-6 sm:px-6 sm:py-8 lg:px-16 lg:py-10">
      <section className="mx-auto grid w-full max-w-6xl overflow-hidden border border-black/20 bg-white shadow-[0_18px_45px_rgba(0,0,0,0.12)] lg:grid-cols-[1.1fr_1fr]">
        <div className="order-2 relative bg-gradient-to-br from-[#121212] via-[#1e1e1e] to-[#0e0e0e] p-5 text-white sm:p-8 lg:order-1 lg:p-12">
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/" className="inline-block rounded-sm bg-[#f4efe4] p-1 transition hover:opacity-90">
              <img src={c2cNexoraLogo} alt="C2C Nexora logo" className="h-9 w-auto sm:h-11" />
            </Link>
            <p className="inline-flex rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
              C2C Nexora Access
            </p>
          </div>
          <p className="mt-3 text-xs text-white/70">
            <Link to="/" className="underline underline-offset-4">
              Back to Home
            </Link>
          </p>
          <h1 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Welcome Back
            <span className="mt-3 block font-sans text-sm font-medium uppercase tracking-[0.28em] text-white/70 sm:text-base">
              Industry Journal For Builders
            </span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
            Sign in to continue your C2C Nexora journey. Track programs, manage tasks, and keep your career growth in motion.
          </p>

          <div className="mt-6 space-y-2 text-sm text-white/85 sm:mt-8 sm:space-y-3">
            <p className="border-l-2 border-white/70 pl-3">Real project workflows</p>
            <p className="border-l-2 border-white/70 pl-3">Mentor-backed execution</p>
            <p className="border-l-2 border-white/70 pl-3">Progress built for industry outcomes</p>
          </div>

          <img
            src={loginBrandImage}
            alt="C2C Nexora login editorial visual"
            className="mt-6 hidden w-full rounded-xl border border-white/20 bg-black/30 p-2 object-contain sm:block"
          />
        </div>

        <div className="order-1 bg-[#f9f4e8] p-5 sm:p-8 lg:order-2 lg:p-12">
          <div className="mb-6 border-b border-black/20 pb-4 sm:mb-8">
            <Link to="/" className="inline-block">
              <img src={c2cNexoraLogo} alt="C2C Nexora" className="mb-3 h-9 w-auto sm:mb-4 sm:h-10" />
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/60">Candidate Login</p>
            <h2 className="mt-2 font-serif text-2xl text-[#161616] sm:text-3xl">Sign In</h2>
            {role === "admin" ? <p className="mt-2 text-xs text-black/60">Test mode: Admin login</p> : null}
            {role === "student" ? <p className="mt-2 text-xs text-black/60">Test mode: Student login</p> : null}
          </div>

          {locationState.registered ? (
            <p className="mb-5 border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              Account created successfully for {locationState.email || "your email"}. Please sign in.
            </p>
          ) : null}
          {locationState.message ? (
            <p className="mb-5 border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800">{locationState.message}</p>
          ) : null}

          <form className="space-y-5" onSubmit={handleLogin}>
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
                placeholder="Enter your password"
                className="w-full border border-black/25 bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-black"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error ? (
              <p className="border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full border border-black bg-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-transparent hover:text-black disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Signing In..." : "Login To C2C Nexora"}
            </button>

            <p className="text-sm text-black/70">
              New to C2C Nexora? Apply for the next batch first. Approved candidates receive official login access from the C2C Nexora team.
            </p>
            <p className="text-sm">
              <Link to="/apply-next-batch" className="font-semibold text-black underline underline-offset-2">
                Apply For Next Batch
              </Link>
            </p>
          </form>

          {showQuickAccess ? (
            <div className="mt-6 border-t border-black/15 pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/60">Quick Test Access</p>
              <p className="mt-2 text-xs text-black/60">
                Temporary local bypass for dashboard testing while DB login has connectivity issues.
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleQuickAccess("admin")}
                  className="border border-black bg-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-transparent hover:text-black"
                >
                  Admin Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickAccess("student")}
                  className="border border-black/30 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-black transition hover:border-black"
                >
                  Student Dashboard
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
