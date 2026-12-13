import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Droplets, LogIn, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../lib/auth";

const LINKS = [
  { to: "/", label: "হোম", end: true },
  { to: "/donors", label: "সব ডোনার" },
  { to: "/available", label: "উপলব্ধ ডোনার" },
  { to: "/add", label: "ডোনার হোন" },
  { to: "/about", label: "আমাদের সম্পর্কে" },
];

export default function Layout() {
  const { userEmail, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="sticky top-0 z-40 bg-[#b91c1c] text-white shadow">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#b91c1c]">
                <Droplets className="h-5 w-5" />
              </span>
              ব্লাডলাইন
              <span className="hidden sm:inline text-xs font-normal opacity-80">BloodLine</span>
            </Link>
            <nav className="hidden md:flex items-center gap-1">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `rounded-full px-3 py-1.5 text-sm transition ${
                      isActive ? "bg-white text-[#b91c1c] font-semibold" : "hover:bg-white/15"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              {userEmail ? (
                <button
                  onClick={handleSignOut}
                  className="ml-1 flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-sm hover:bg-white/25"
                >
                  <LogOut className="h-4 w-4" /> লগআউট
                </button>
              ) : (
                <NavLink
                  to="/login"
                  className="ml-1 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-[#b91c1c]"
                >
                  <LogIn className="h-4 w-4" /> সাইন ইন
                </NavLink>
              )}
            </nav>
            <button
              className="md:hidden rounded p-2 hover:bg-white/15"
              onClick={() => setOpen(!open)}
              aria-label="মেনু"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="md:hidden border-t border-white/20 px-4 py-3 flex flex-col gap-1">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm ${isActive ? "bg-white text-[#b91c1c] font-semibold" : "hover:bg-white/15"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            {userEmail ? (
              <button
                onClick={() => { setOpen(false); handleSignOut(); }}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm hover:bg-white/15 text-left"
              >
                <LogOut className="h-4 w-4" /> লগআউট ({userEmail})
              </button>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setOpen(false)}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm bg-white text-[#b91c1c] font-semibold"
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

      <footer className="bg-[#7f1d1d] text-white">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm">
          <p className="flex items-center justify-center gap-2 font-bold text-base">
            <Droplets className="h-5 w-5" /> ব্লাডলাইন — রক্তদান, জীবনদান
          </p>
          <p className="mt-2 opacity-80">
            আপনার এক ব্যাগ রক্ত বাঁচাতে পারে একটি জীবন। আজই ডোনার হিসেবে যুক্ত হোন।
          </p>
          <p className="mt-3 opacity-60 text-xs">© {new Date().getFullYear()} ব্লাডলাইন</p>
        </div>
      </footer>
    </div>
  );
}
