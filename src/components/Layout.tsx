import { ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { clearAuth, getStoredUser } from "../utils/auth";
import { c2cNexoraLogo } from "../assets/brand";

type LayoutProps = {
  children: ReactNode;
};

type NavItem = {
  label: string;
  path: string;
  badge: string;
};

function NavLinkItem({
  item,
  currentPath,
  compact = false,
}: {
  item: NavItem;
  currentPath: string;
  compact?: boolean;
}) {
  const isActive = currentPath === item.path;

  return (
    <Link
      to={item.path}
      className={
        compact
          ? `group inline-flex items-center gap-2 rounded-full border px-3 py-2 transition ${
              isActive
                ? "border-[#d7c3a1] bg-[#f4ebdc] text-black"
                : "border-black/15 bg-white/70 text-black/80 hover:border-black/40 hover:bg-white"
            }`
          : `group grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border px-4 py-3 transition ${
              isActive
                ? "border-[#d7c3a1] bg-[#f4ebdc] text-black"
                : "border-black/15 bg-white/70 text-black/80 hover:border-black/40 hover:bg-white"
            }`
      }
    >
      <span className={compact ? "text-[10px] font-semibold uppercase tracking-[0.14em]" : "text-sm font-semibold uppercase tracking-[0.14em]"}>
        {item.label}
      </span>
      <span
        className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] ${
          isActive ? "bg-black text-white" : "bg-black/10 text-black/70"
        }`}
      >
        {item.badge}
      </span>
    </Link>
  );
}

export default function Layout({ children }: LayoutProps) {
  const user = getStoredUser();
  const navigate = useNavigate();
  const location = useLocation();

  const primaryNav: NavItem[] = [
    { label: "Dashboard", path: "/dashboard", badge: "Core" },
    { label: "Programs", path: "/programs", badge: "Track" },
    { label: "Tasks", path: "/tasks", badge: "Work" },
    { label: "Attendance", path: "/attendance", badge: "Daily" },
  ];

  const adminNav: NavItem[] = [
    { label: "Interests", path: "/admin/interests", badge: "Leads" },
    { label: "Create Program", path: "/admin/create-program", badge: "Admin" },
    { label: "Create Task", path: "/admin/create-task", badge: "Admin" },
  ];

  const handleLogout = () => {
    clearAuth();
    navigate("/login", { replace: true });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#ede4d3]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(0,0,0,0.08),transparent_34%),radial-gradient(circle_at_90%_100%,rgba(0,0,0,0.1),transparent_42%)]" />

      <div className="relative mx-auto grid min-h-screen max-w-[1650px] gap-3 p-3 sm:gap-4 sm:p-4 lg:grid-cols-[96px_330px_minmax(0,1fr)] lg:p-6">
        <section className="rounded-2xl border border-black/20 bg-[#f7f0e3] p-4 shadow-[0_16px_40px_rgba(0,0,0,0.1)] lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <img src={c2cNexoraLogo} alt="C2C Nexora" className="h-9 w-auto" />
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-black/20 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-black"
            >
              Logout
            </button>
          </div>

          <div className="mt-4 overflow-x-auto pb-1">
            <div className="flex w-max gap-2">
              {primaryNav.map((item) => (
                <NavLinkItem key={item.path} item={item} currentPath={location.pathname} compact />
              ))}
            </div>
          </div>

          {user.role === "admin" ? (
            <div className="mt-3 overflow-x-auto pb-1">
              <div className="flex w-max gap-2">
                {adminNav.map((item) => (
                  <NavLinkItem key={item.path} item={item} currentPath={location.pathname} compact />
                ))}
              </div>
            </div>
          ) : null}
        </section>

        <aside className="hidden rounded-3xl border border-black/20 bg-[#111111] p-4 text-white lg:flex lg:flex-col lg:items-center lg:justify-between">
          <div className="mt-2 flex rotate-180 flex-col items-center gap-5 [writing-mode:vertical-rl]">
            <span className="text-[10px] font-semibold uppercase tracking-[0.36em] text-white/70">C2C Nexora</span>
            <span className="h-16 w-px bg-white/30" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d7c3a1]">Campus To Corporate</span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="mb-2 rounded-full border border-white/30 px-3 py-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-white/10"
          >
            Logout
          </button>
        </aside>

        <aside className="hidden flex-col rounded-3xl border border-black/20 bg-[#f7f0e3] p-5 shadow-[0_25px_60px_rgba(0,0,0,0.12)] sm:p-6 lg:flex">
          <div className="border-b border-black/20 pb-5">
            <img src={c2cNexoraLogo} alt="C2C Nexora" className="h-12 w-auto" />
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-black/60">Workspace Deck</p>
            <p className="mt-1 text-sm text-black/70">
              {user.role === "admin" ? "Administrator Console" : "Student Control Room"}
            </p>
          </div>

          <div className="mt-5 space-y-3">
            {primaryNav.map((item) => (
              <NavLinkItem key={item.path} item={item} currentPath={location.pathname} />
            ))}
          </div>

          {user.role === "admin" ? (
            <div className="mt-6 border-t border-black/15 pt-5">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-black/60">Admin Tools</p>
              <div className="space-y-3">
                {adminNav.map((item) => (
                  <NavLinkItem key={item.path} item={item} currentPath={location.pathname} />
                ))}
              </div>
            </div>
          ) : null}

          <button
            type="button"
            onClick={handleLogout}
            className="mt-6 rounded-xl border border-black bg-black px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-transparent hover:text-black lg:hidden"
          >
            Logout
          </button>
        </aside>

        <main className="relative overflow-hidden rounded-2xl border border-black/20 bg-[#fdf9f1] shadow-[0_18px_45px_rgba(0,0,0,0.12)] sm:rounded-3xl sm:shadow-[0_30px_90px_rgba(0,0,0,0.12)]">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/[0.06] to-transparent" />
          <header className="relative flex flex-wrap items-center justify-between gap-3 border-b border-black/15 px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/60 sm:text-[11px] sm:tracking-[0.22em]">Command Surface</p>
              <h1 className="font-serif text-xl text-black sm:text-2xl lg:text-3xl">C2C Nexora Platform</h1>
            </div>
            <div className="rounded-full border border-black/20 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/70 sm:px-4 sm:text-xs sm:tracking-[0.16em]">
              {user.role || "Member"}
            </div>
          </header>

          <section className="relative p-4 sm:p-6 lg:p-8">{children}</section>
        </main>
      </div>
    </div>
  );
}
