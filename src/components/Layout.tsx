import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Droplets, LogIn, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../lib/auth";

const PUBLIC_LINKS = [
  { to: "/", label: "হোম", end: true },
  { to: "/about", label: "আমাদের সম্পর্কে" },
];

const ADMIN_LINKS = [
  { to: "/", label: "হোম", end: true },
  { to: "/donors", label: "সব ডোনার" },
  { to: "/available", label: "উপলব্ধ ডোনার" },
  { to: "/add", label: "ডোনার যুক্ত করুন" },
  { to: "/about", label: "আমাদের সম্পর্কে" },
];

export default function Layout() {
  const { userEmail, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const links = userEmail ? ADMIN_LINKS : PUBLIC_LINKS;

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3 py-1.5 text-sm transition ${
      isActive ? "bg-white font-semibold text-pine-800" : "text-emerald-100 hover:bg-white/15 hover:text-white"
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-gradient-to-r from-pine-900 via-pine-800 to-pine-700 text-white shadow-lg shadow-pine-950/30 border-b-2 border-amber-400">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-pine-800 shadow">
                <Droplets className="h-5 w-5" />
              </span>
              ব্লাডলাইন
              <span className="hidden text-xs font-normal opacity-80 sm:inline">BloodLine</span>
            </Link>
            <nav className="hidden items-center gap-1 md:flex">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end} className={linkCls}>
                  {l.label}
                </NavLink>
              ))}
              {userEmail ? (
                <button
                  onClick={handleSignOut}
                  className="ml-1 flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-sm text-white hover:bg-white/25"
                >
                  <LogOut className="h-4 w-4" /> লগআউট (অ্যাডমিন)
                </button>
              ) : (
                <NavLink
                  to="/login"
                  className="ml-1 flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1.5 text-sm font-semibold text-pine-950 shadow hover:bg-amber-300"
                >
                  <LogIn className="h-4 w-4" /> সাইন ইন
                </NavLink>
              )}
            </nav>
            <button
              className="rounded p-2 hover:bg-white/15 md:hidden"
              onClick={() => setOpen(!open)}
              aria-label="মেনু"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="flex flex-col gap-1 border-t border-white/20 px-4 py-3 md:hidden">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm ${
                    isActive ? "bg-white font-semibold text-pine-800" : "text-emerald-100 hover:bg-white/15"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            {userEmail ? (
              <button
                onClick={() => { setOpen(false); handleSignOut(); }}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-left text-sm text-emerald-100 hover:bg-white/15"
              >
                <LogOut className="h-4 w-4" /> লগআউট (অ্যাডমিন)
              </button>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setOpen(false)}
                className="flex items-center gap-1 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-pine-950 hover:bg-amber-300"
              >
                <LogIn className="h-4 w-4" /> সাইন ইন
              </NavLink>
            )}
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-pine-950 text-white border-t-2 border-amber-400/70">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm">
          <p className="flex items-center justify-center gap-2 text-base font-bold">
            <Droplets className="h-5 w-5 text-amber-400" /> ব্লাডলাইন — রক্তদান, জীবনদান
          </p>
          <p className="mt-2 opacity-80">
            এই সাইটটি শুধু অ্যাডমিন ব্যবহার করেন। ডোনারদের তথ্য অ্যাডমিন যুক্ত করেন ও দেখাশোনা করেন।
          </p>
          <p className="mt-3 text-xs opacity-60">© {new Date().getFullYear()} ব্লাডলাইন</p>
        </div>
      </footer>
    </div>
  );
}
