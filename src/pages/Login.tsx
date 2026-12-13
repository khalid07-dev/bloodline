import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { KeyRound, LogIn, LogOut, ShieldAlert } from "lucide-react";
import { useAuth } from "../lib/auth";

export default function Login() {
  const { configured, userEmail, loading, signIn, changePassword, signOut } = useAuth();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  // পাসওয়ার্ড বদলানো (লগইন থাকলে)
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [passMsg, setPassMsg] = useState("");
  const [passErr, setPassErr] = useState("");
  const [passBusy, setPassBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!userId.trim()) { setError("ইউজার আইডি দিন।"); return; }
    if (!password) { setError("পাসওয়ার্ড দিন।"); return; }
    setBusy(true);
    const err = await signIn(userId, password);
    setBusy(false);
    if (err) setError(err === "Invalid login credentials" ? "ইউজার আইডি বা পাসওয়ার্ড ভুল।" : err);
    else navigate("/donors");
  };

  const submitChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassMsg("");
    setPassErr("");
    if (newPass.length < 6) { setPassErr("নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।"); return; }
    if (newPass !== confirmPass) { setPassErr("দুইবার একই পাসওয়ার্ড দিন।"); return; }
    setPassBusy(true);
    const err = await changePassword(newPass);
    setPassBusy(false);
    if (err) setPassErr("পাসওয়ার্ড বদলানো যায়নি — আবার চেষ্টা করুন।");
    else {
      setPassMsg("পাসওয়ার্ড সফলভাবে বদলানো হয়েছে।");
      setNewPass("");
      setConfirmPass("");
    }
  };

  if (loading) return <p className="py-16 text-center text-slate-500">লোড হচ্ছে…</p>;

  if (!configured) {
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center shadow-sm">
          <ShieldAlert className="mx-auto h-10 w-10 text-amber-600" />
          <h1 className="mt-3 text-2xl font-extrabold text-slate-900">অ্যাডমিন লগইন আপাতত বন্ধ আছে</h1>
          <p className="mt-2 text-slate-600">
            অ্যাডমিন লগইনের জন্য Supabase সেটআপ দরকার। নতুন BloodLine Supabase প্রজেক্টের
            URL ও anon key দিয়ে সাইটটি সেটআপ হলে লগইন চালু হবে।
          </p>
        </div>
      </div>
    );
  }

  // লগইন থাকলে: অ্যাডমিন কার্ড + পাসওয়ার্ড বদলানো
  if (userEmail) {
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <div className="rounded-2xl border border-pine-100 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-extrabold text-slate-900">অ্যাডমিন সাইন ইন করা আছে</h1>
          <p className="mt-1 text-sm text-slate-600">
            ইউজার আইডি: <b className="text-pine-700">admin</b>
          </p>
          <Link
            to="/donors"
            className="mt-4 block rounded-xl bg-pine-700 py-3 text-center font-bold text-white hover:bg-pine-800"
          >
            সব ডোনার দেখুন
          </Link>

          <form onSubmit={submitChangePassword} className="mt-6 border-t border-pine-100 pt-5">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <KeyRound className="h-5 w-5 text-pine-700" /> পাসওয়ার্ড বদলান
            </h2>
            <label className="mt-4 block text-sm font-bold text-slate-700">নতুন পাসওয়ার্ড</label>
            <input
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="কমপক্ষে ৬ অক্ষর"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-pine-700"
            />
            <label className="mt-3 block text-sm font-bold text-slate-700">নতুন পাসওয়ার্ড আবার দিন</label>
            <input
              type="password"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-pine-700"
            />
            {passErr && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{passErr}</p>}
            {passMsg && <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">{passMsg}</p>}
            <button
              type="submit"
              disabled={passBusy}
              className="mt-4 w-full rounded-xl bg-slate-900 py-2.5 font-bold text-white hover:bg-slate-800 disabled:opacity-50"
            >
              {passBusy ? "বদলানো হচ্ছে…" : "পাসওয়ার্ড বদলান"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => void signOut()}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-200"
          >
            <LogOut className="h-4 w-4" /> লগআউট
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <form onSubmit={submit} className="rounded-2xl border border-pine-100 bg-white p-6 shadow-sm">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
          <LogIn className="h-6 w-6 text-pine-700" /> অ্যাডমিন সাইন ইন
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          এই সাইট শুধু অ্যাডমিন ব্যবহার করেন। ইউজার আইডি ও পাসওয়ার্ড দিয়ে সাইন ইন করুন।
        </p>
        <label className="mt-5 block text-sm font-bold text-slate-700">ইউজার আইডি</label>
        <input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="admin"
          autoComplete="username"
          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-pine-700"
        />
        <label className="mt-4 block text-sm font-bold text-slate-700">পাসওয়ার্ড</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          autoComplete="current-password"
          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-pine-700"
        />
        {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="mt-5 w-full rounded-xl bg-gradient-to-r from-pine-700 to-teal-600 py-3 font-bold text-white shadow hover:from-pine-800 hover:to-teal-700 disabled:opacity-50"
        >
          {busy ? "সাইন ইন হচ্ছে…" : "সাইন ইন"}
        </button>
      </form>
    </div>
  );
}
