import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Droplets, HeartHandshake, Search, ShieldCheck, Users, Clock } from "lucide-react";
import { BLOOD_GROUPS, DISTRICTS, fetchDonors, type Donor } from "../lib/donors";
import { bn, isAvailable } from "../lib/availability";
import { EmptyState, LoadingState } from "../components/Shared";

export default function Home() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(true);
  const [blood, setBlood] = useState("");
  const [district, setDistrict] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchDonors().then(setDonors).catch(() => setDonors([])).finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    const available = donors.filter((d) => isAvailable(d.last_donation_date)).length;
    const totalDonations = donors.reduce((s, d) => s + d.donation_count, 0);
    return { total: donors.length, available, totalDonations };
  }, [donors]);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (blood) q.set("blood", blood);
    if (district) q.set("district", district);
    navigate(`/donors?${q.toString()}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#fef2f2] to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-100 px-4 py-1.5 text-sm font-bold text-[#b91c1c]">
            <Droplets className="h-4 w-4" /> রক্তদান, জীবনদান
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
            আপনার এক ব্যাগ রক্ত<br />বাঁচাতে পারে একটি জীবন
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
            ব্লাডলাইনে খুঁজুন আপনার গ্রুপের উপলব্ধ রক্তদাতা, অথবা নিজে ডোনার হিসেবে যুক্ত হোন — সহজ, দ্রুত, সম্পূর্ণ বিনামূল্যে।
          </p>

          {/* Search */}
          <form onSubmit={search} className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-red-100 sm:flex-row">
            <select value={blood} onChange={(e) => setBlood(e.target.value)} className="flex-1 rounded-xl border border-slate-200 px-3 py-3 text-slate-700 outline-none focus:border-[#b91c1c]">
              <option value="">সব ব্লাড গ্রুপ</option>
              {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
            <select value={district} onChange={(e) => setDistrict(e.target.value)} className="flex-1 rounded-xl border border-slate-200 px-3 py-3 text-slate-700 outline-none focus:border-[#b91c1c]">
              <option value="">সব জেলা</option>
              {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-[#b91c1c] px-6 py-3 font-bold text-white hover:bg-[#991b1b]">
              <Search className="h-4 w-4" /> ডোনার খুঁজুন
            </button>
          </form>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/add" className="flex items-center gap-2 rounded-full bg-[#b91c1c] px-6 py-3 font-bold text-white shadow hover:bg-[#991b1b]">
              <HeartHandshake className="h-5 w-5" /> ডোনার হিসেবে যুক্ত হোন
            </Link>
            <Link to="/available" className="flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 font-bold text-white shadow hover:bg-green-700">
              <Clock className="h-5 w-5" /> এখন উপলব্ধ ডোনার দেখুন
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        {loading ? (
          <LoadingState />
        ) : donors.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-3 gap-3 sm:gap-6">
            <div className="rounded-2xl bg-red-50 p-4 text-center sm:p-6">
              <Users className="mx-auto h-7 w-7 text-[#b91c1c]" />
              <p className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-4xl">{bn(stats.total)}</p>
              <p className="text-sm text-slate-600">মোট ডোনার</p>
            </div>
            <div className="rounded-2xl bg-green-50 p-4 text-center sm:p-6">
              <ShieldCheck className="mx-auto h-7 w-7 text-green-600" />
              <p className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-4xl">{bn(stats.available)}</p>
              <p className="text-sm text-slate-600">এখন উপলব্ধ</p>
            </div>
            <div className="rounded-2xl bg-red-50 p-4 text-center sm:p-6">
              <Droplets className="mx-auto h-7 w-7 text-[#b91c1c]" />
              <p className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-4xl">{bn(stats.totalDonations)}</p>
              <p className="text-sm text-slate-600">মোট রক্তদান</p>
            </div>
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 pb-14">
        <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">কীভাবে কাজ করে?</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { n: "১", t: "ডোনার খুঁজুন", d: "ব্লাড গ্রুপ ও জেলা দিয়ে খুঁজুন — সবুজ চিহ্ন মানেই এখন রক্ত দিতে পারবেন।" },
            { n: "২", t: "সরাসরি যোগাযোগ করুন", d: "ডোনারের ফোন নম্বরে কল করুন — কোনো মধ্যস্থতাকারী নেই, কোনো ফি নেই।" },
            { n: "৩", t: "নিজেও ডোনার হোন", d: "ফরমটি পূরণ করুন — ১২০ দিন পর পর রক্ত দিলে সুস্থ থাকবেন, জীবনও বাঁচবে।" },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border border-slate-200 p-6 text-center shadow-sm">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#b91c1c] text-xl font-extrabold text-white">{s.n}</span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{s.t}</h3>
              <p className="mt-1 text-sm text-slate-600">{s.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
