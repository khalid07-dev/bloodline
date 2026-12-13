import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, ShieldAlert } from "lucide-react";
import { useAuth } from "../lib/auth";

export default function Login() {
  const { configured, userEmail, loading, signIn, signInWithGoogle, signOut } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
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
        <button
          type="button"
          disabled={googleBusy}
          onClick={() => {
            setError("");
            setGoogleBusy(true);
            void signInWithGoogle().then((err) => {
              setGoogleBusy(false);
              if (err) setError(err);
            });
          }}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white py-3 font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.1h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.2-2.1 3.7-5.1 3.7-8.6z" />
            <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5.1L1.3 17.2C3.3 21.2 7.3 24 12 24z" />
            <path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3L1.3 6.8C.5 8.4 0 10.1 0 12s.5 3.6 1.3 5.2l3.9-2.9z" />
            <path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.8 1.3 6.8l3.9 2.9c.9-2.9 3.6-5 6.8-5z" />
          </svg>
          {googleBusy ? "Google-এ যাওয়া হচ্ছে…" : "Google (জিমেইল) দিয়ে সাইন ইন"}
        </button>
        <div className="my-5 flex items-center gap-3 text-xs font-semibold text-slate-400">
          <span className="h-px flex-1 bg-slate-200" /> অথবা ইমেইল-পাসওয়ার্ড দিয়ে <span className="h-px flex-1 bg-slate-200" />
        </div>
        <label className="block text-sm font-bold text-slate-700">ইমেইল</label>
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
