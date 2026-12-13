import { Link } from "react-router-dom";
import { Clock, Droplets, HeartHandshake, LogIn, MapPin, ShieldCheck, Users } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero — রাজশাহী সবুজ গ্রেডিয়েন্ট, সাদা লেখা */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pine-950 via-pine-800 to-teal-700 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.35) 0, transparent 220px), radial-gradient(circle at 85% 70%, rgba(255,255,255,0.25) 0, transparent 260px), radial-gradient(circle at 60% 10%, rgba(255,255,255,0.2) 0, transparent 180px)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:py-24">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-sm font-bold text-pine-950 shadow">
              <MapPin className="h-4 w-4" /> রাজশাহী অঞ্চল
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold ring-1 ring-white/30 backdrop-blur">
              <Droplets className="h-4 w-4" /> রক্তদান, জীবনদান
            </span>
          </div>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-6xl">
            ব্লাডলাইন
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-emerald-100 sm:text-xl">
            আপনার এক ব্যাগ রক্ত বাঁচাতে পারে একটি জীবন
          </p>
          <p className="mx-auto mt-3 max-w-xl text-emerald-200/80">
            ব্লাডলাইনের ডোনার তালিকা শুধু অ্যাডমিন পরিচালনা করেন — প্রয়োজনের সময়
            সঠিক ডোনারকে দ্রুত খুঁজে পাওয়ার সহজ ব্যবস্থা।
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/login"
              className="flex items-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-pine-800 shadow-lg shadow-pine-950/40 transition hover:bg-pine-50"
            >
              <LogIn className="h-5 w-5" /> অ্যাডমিন সাইন ইন
            </Link>
            <Link
              to="/about"
              className="flex items-center gap-2 rounded-full px-7 py-3 font-bold text-white ring-1 ring-white/50 transition hover:bg-white/10"
            >
              <HeartHandshake className="h-5 w-5" /> আমাদের সম্পর্কে
            </Link>
          </div>
        </div>
        <div className="relative h-2 bg-gradient-to-r from-amber-400 via-emerald-400 to-pine-600 opacity-80" />
      </section>

      {/* কীভাবে কাজ করে — অ্যাডমিনের কাজের ধাপ */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">কীভাবে কাজ করে?</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">
          পুরো তালিকা অ্যাডমিনের হাতে — ডোনার যুক্ত করা, খোঁজা আর যোগাযোগ করা সব এক জায়গায়।
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { n: "১", t: "অ্যাডমিন সাইন ইন করুন", d: "ইউজার আইডি ও পাসওয়ার্ড দিয়ে সাইন ইন করলেই ডোনার তালিকা খুলবে।" },
            { n: "২", t: "ডোনার যুক্ত করুন", d: "নাম, ফোন, ব্লাড গ্রুপ ও শেষ দানের তারিখ দিয়ে নতুন ডোনার রেজিস্ট্রেশন করুন।" },
            { n: "৩", t: "প্রয়োজনে খুঁজে কল করুন", d: "তালিকায় দেখা যায় কে Available আর কার কতদিন বাকি — সরাসরি কল করুন।" },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border border-pine-100 bg-white p-6 text-center shadow-sm transition hover:shadow-md">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pine-700 to-teal-600 text-xl font-extrabold text-white shadow">
                {s.n}
              </span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{s.t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* যোগ্যতা */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-pine-100 sm:p-8">
          <h2 className="text-center text-2xl font-extrabold text-slate-900">কে রক্ত দিতে পারবেন?</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Users, t: "বয়স ১৮–৬০ বছর", d: "সুস্থ প্রাপ্তবয়স্ক যে কেউ দিতে পারেন।" },
              { icon: Clock, t: "১২০ দিনের ব্যবধান", d: "শেষ দানের ১২০ দিন পর আবার দেওয়া যায়।" },
              { icon: ShieldCheck, t: "সুস্থ থাকতে হবে", d: "জ্বর, সংক্রমণ বা বড় অসুখ থাকলে দেওয়া যাবে না।" },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl bg-pine-50/70 p-5 text-center">
                <c.icon className="mx-auto h-8 w-8 text-pine-700" />
                <p className="mt-2 font-bold text-slate-900">{c.t}</p>
                <p className="mt-1 text-sm text-slate-600">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-sm text-slate-500">
            রক্ত দেওয়ার আগে হাসপাতাল/ব্লাড ব্যাংক স্বাস্থ্য পরীক্ষা করে নেবে — তাদের সিদ্ধান্তই চূড়ান্ত।
          </p>
        </div>
      </section>
    </div>
  );
}
