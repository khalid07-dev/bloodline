import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Phone } from "lucide-react";
import { fetchDonors, sortAvailableOldestFirst, sortByDaysLeft, type Donor } from "../lib/donors";
import { bn, isAvailable } from "../lib/availability";
import DonorCard from "../components/DonorCard";
import { EmptyState, LoadingState } from "../components/Shared";

export default function Available() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    setLoading(true);
    fetchDonors().then(setDonors).catch(() => setDonors([])).finally(() => setLoading(false));
  }, [version]);

  const available = useMemo(
    () =>
      sortByDaysLeft(
        sortAvailableOldestFirst(donors.filter((d) => isAvailable(d.last_donation_date)))
      ),
    [donors]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="rounded-2xl bg-gradient-to-r from-emerald-700 to-emerald-600 px-6 py-8 text-center text-white shadow">
        <CheckCircle2 className="mx-auto h-10 w-10" />
        <h1 className="mt-2 text-3xl font-extrabold">উপলব্ধ ডোনার</h1>
        <p className="mt-1 opacity-90">
          এই ডোনাররা রক্ত দেওয়ার জন্য প্রস্তুত — শেষ দানের ১২০ দিন পেরিয়ে গেছে, অথবা কখনো দেননি।
        </p>
        {!loading && (
          <p className="mt-3 inline-block rounded-full bg-white px-4 py-1.5 text-sm font-bold text-emerald-700">
            মোট {bn(available.length)} জন Available
          </p>
        )}
      </div>

      <div className="mt-6">
        {loading ? (
          <LoadingState />
        ) : available.length === 0 ? (
          <EmptyState text="এই মুহূর্তে কোনো উপলব্ধ ডোনার নেই — প্রথম ডোনার হিসেবে যুক্ত হোন" />
        ) : (
          <div className="flex flex-col gap-3">
            {available.map((d, i) => (
              <DonorCard key={d.id} donor={d} tone={i % 2 === 1} onChanged={() => setVersion((v) => v + 1)} />
            ))}
          </div>
        )}
      </div>

      {!loading && available.length > 0 && (
        <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
          <p className="flex items-center justify-center gap-2 font-bold text-emerald-800">
            <Phone className="h-5 w-5" /> জরুরি প্রয়োজনে সরাসরি কল করুন
          </p>
          <p className="mt-1 text-sm text-emerald-700">
            ডোনারের সারিতে ফোন নম্বরে ট্যাপ করলেই কল যাবে। রক্ত নেওয়ার আগে হাসপাতালের নিয়ম মেনে চলুন।
          </p>
          <Link to="/donors" className="mt-3 inline-block rounded-full bg-emerald-600 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-700">
            সব ডোনার দেখুন
          </Link>
        </div>
      )}
    </div>
  );
}
