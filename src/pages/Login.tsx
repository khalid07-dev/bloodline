import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, ShieldAlert } from "lucide-react";
import { useAuth } from "../lib/auth";

export default function Login() {
  const { configured, userEmail, loading, signIn, signOut } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && userEmail) navigate("/donors");
  }, [loading, userEmail, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    const err = await signIn(email.trim(), password);
    setBusy(false);
    if (err) setError(err === "Invalid login credentials" ? "ইমেইল বা পাসওয়ার্ড ভুল।" : err);
    else navigate("/donors");
  };

  if (loading) return <p className="py-16 text-center text-slate-500">লোড হচ্ছে…</p>;

  if (!configured) {
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-amber-600" />
          <h1 className="mt-3 text-2xl font-extrabold text-slate-900">অ্যাডমিন লগইন আপাতত বন্ধ আছে</h1>
          <p className="mt-2 text-slate-600">
            অ্যাডমিন লগইনের জন্য Supabase সেটআপ দরকার। নতুন BloodLine Supabase প্রজেক্টের
            URL ও anon key দিয়ে সাইটটি সেটআপ হলে লগইন চালু হবে।
          </p>
          <p className="mt-3 text-sm text-slate-500">
            ডোনার খোঁজা, ডোনার যুক্ত হওয়া ও উপলব্ধ তালিকা — এসব সুবিধা এখনো পুরোপুরি চলছে।
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
          <LogIn className="h-6 w-6 text-[#b91c1c]" /> অ্যাডমিন সাইন ইন
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          সাইন ইন করলে ডোনার সম্পাদনা, মুছে ফেলা ও “আজ রক্ত দিয়েছেন” চিহ্নিত করা যাবে।
        </p>
        <label className="mt-5 block text-sm font-bold text-slate-700">ইমেইল</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@example.com"
          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#b91c1c]"
        />
        <label className="mt-4 block text-sm font-bold text-slate-700">পাসওয়ার্ড</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#b91c1c]"
        />
        {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="mt-5 w-full rounded-xl bg-[#b91c1c] py-3 font-bold text-white hover:bg-[#991b1b] disabled:opacity-50"
        >
          {busy ? "সাইন ইন হচ্ছে…" : "সাইন ইন"}
        </button>
        {userEmail && (
          <button
            type="button"
            onClick={() => void signOut()}
            className="mt-3 w-full rounded-xl bg-slate-100 py-2.5 text-sm font-bold text-slate-700"
          >
            লগআউট ({userEmail})
          </button>
        )}
      </form>
    </div>
  );
}
