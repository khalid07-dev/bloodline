import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { BLOOD_GROUPS, DISTRICTS, fetchDonors, sortByDaysLeft, type Donor } from "../lib/donors";
import { bn, daysLeft, isAvailable } from "../lib/availability";
import DonorCard from "../components/DonorCard";
import { EmptyState, LoadingState } from "../components/Shared";

export default function Donors() {
  const [params, setParams] = useSearchParams();
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0);

  const blood = params.get("blood") ?? "";
  const district = params.get("district") ?? "";
  const availOnly = params.get("available") === "1";
  const q = params.get("q") ?? "";

  useEffect(() => {
    setLoading(true);
    fetchDonors().then(setDonors).catch(() => setDonors([])).finally(() => setLoading(false));
  }, [version]);

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  };

  const filtered = useMemo(() => {
    let list = donors;
    if (blood) list = list.filter((d) => d.blood_group === blood);
    if (district) list = list.filter((d) => d.district === district);
    if (availOnly) list = list.filter((d) => isAvailable(d.last_donation_date));
    if (q.trim()) {
      const needle = q.trim();
      list = list.filter((d) => d.name.includes(needle) || d.phone.includes(needle));
    }
    // সবার আগে যিনি সবচেয়ে তাড়াতাড়ি রক্ত দিতে পারবেন (১ দিন বাকি → ২ দিন …)
    return sortByDaysLeft(list);
  }, [donors, blood, district, availOnly, q]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold text-slate-900">সব ডোনার</h1>
      <p className="mt-1 text-slate-600">
        তালিকাটি সাজানো হয়েছে যিনি সবচেয়ে তাড়াতাড়ি রক্ত দিতে পারবেন তাঁকে আগে রেখে।
        {!loading && donors.length > 0 && (
          <> মোট <span className="font-bold text-rose-700">{bn(filtered.length)}</span> জন ডোনার পাওয়া গেছে।</>
        )}
      </p>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-2 rounded-2xl border border-rose-100 bg-white p-3 shadow-sm sm:flex-row sm:flex-wrap">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => set("q", e.target.value)}
            placeholder="নাম বা ফোন নম্বর দিয়ে খুঁজুন…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 outline-none focus:border-rose-700"
          />
        </div>
        <select value={blood} onChange={(e) => set("blood", e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 outline-none focus:border-rose-700">
          <option value="">সব ব্লাড গ্রুপ</option>
          {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <select value={district} onChange={(e) => set("district", e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 outline-none focus:border-rose-700">
          <option value="">সব জেলা</option>
          {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={availOnly}
            onChange={(e) => set("available", e.target.checked ? "1" : "")}
            className="h-4 w-4 accent-emerald-600"
          />
          শুধু উপলব্ধ
        </label>
      </div>

      <div className="mt-6">
        {loading ? (
          <LoadingState />
        ) : filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((d, i) => (
              <DonorCard key={d.id} donor={d} tone={i % 2 === 1} onChanged={() => setVersion((v) => v + 1)} />
            ))}
          </div>
        )}
      </div>

      {!loading && filtered.length > 0 && (
        <p className="mt-6 text-center text-xs text-slate-400">
          উপলব্ধ ডোনার সবুজ চিহ্নে দেখানো হয়। শেষ রক্তদানের ১২০ দিন পর আবার রক্ত দেওয়া যায় —{" "}
          {filtered.filter((d) => daysLeft(d.last_donation_date) === 0).length > 0 &&
            `${bn(filtered.filter((d) => daysLeft(d.last_donation_date) === 0).length)} জন এখন দিতে পারবেন।`}
        </p>
      )}
    </div>
  );
}
