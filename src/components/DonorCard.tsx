import { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Droplets, Hash, MapPin, Phone, Trash2, Pencil, HeartHandshake } from "lucide-react";
import type { Donor } from "../lib/donors";
import { deleteDonor, markDonatedToday } from "../lib/donors";
import { availabilityLabel, bn, daysLeft, formatDateBn, isAvailable, nextEligibleDate } from "../lib/availability";
import { useAuth } from "../lib/auth";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return parts.slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}

export default function DonorCard({ donor, onChanged }: { donor: Donor; onChanged: () => void }) {
  const { userEmail } = useAuth();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const available = isAvailable(donor.last_donation_date);
  const left = daysLeft(donor.last_donation_date);
  const next = nextEligibleDate(donor.last_donation_date);

  const handleDonated = async () => {
    setBusy(true);
    try {
      await markDonatedToday(donor);
      setMsg("ধন্যবাদ! আজকের রক্তদান সংরক্ষণ করা হয়েছে।");
      onChanged();
    } catch {
      setMsg("সংরক্ষণ করা যায়নি — আবার চেষ্টা করুন।");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setBusy(true);
    try {
      await deleteDonor(donor.id);
      onChanged();
    } catch {
      setMsg("মুছতে সমস্যা হয়েছে — আবার চেষ্টা করুন।");
      setConfirmDelete(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <article
      className={`rounded-2xl border bg-white p-4 shadow-sm transition hover:shadow-md ${
        available ? "border-green-200 ring-1 ring-green-100" : "border-slate-200"
      }`}
    >
      <div className="flex gap-3">
        {donor.photo_url ? (
          <img
            src={donor.photo_url}
            alt={donor.name}
            className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-red-100"
          />
        ) : (
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#b91c1c] text-xl font-bold text-white">
            {initials(donor.name)}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-lg font-bold text-slate-900">{donor.name}</h3>
            <span className="rounded-full bg-[#b91c1c] px-2.5 py-0.5 text-xs font-bold text-white">
              {donor.blood_group}
            </span>
            {available && (
              <span className="flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-700">
                <span className="h-2 w-2 rounded-full bg-green-600" />
                উপলব্ধ
              </span>
            )}
          </div>
          <a href={`tel:${donor.phone}`} className="mt-0.5 flex items-center gap-1 text-sm text-slate-600 hover:text-[#b91c1c]">
            <Phone className="h-3.5 w-3.5" /> {bn(donor.phone)}
          </a>
          {donor.district && (
            <p className="flex items-center gap-1 text-sm text-slate-500">
              <MapPin className="h-3.5 w-3.5" /> {donor.district}
              {donor.address ? `, ${donor.address}` : ""}
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center text-xs">
        <div>
          <p className="flex items-center justify-center gap-1 text-slate-400">
            <Calendar className="h-3.5 w-3.5" /> শেষ দান
          </p>
          <p className="mt-0.5 font-semibold text-slate-700">{formatDateBn(donor.last_donation_date)}</p>
        </div>
        <div>
          <p className="flex items-center justify-center gap-1 text-slate-400">
            <Droplets className="h-3.5 w-3.5" /> মোট দান
          </p>
          <p className="mt-0.5 font-semibold text-slate-700">{bn(donor.donation_count)} বার</p>
        </div>
        <div>
          <p className="flex items-center justify-center gap-1 text-slate-400">
            <Hash className="h-3.5 w-3.5" /> পরের দান
          </p>
          <p className="mt-0.5 font-semibold text-slate-700">
            {next ? formatDateBn(next.toISOString().slice(0, 10)) : "যেকোনো সময়"}
          </p>
        </div>
      </div>

      <p
        className={`mt-3 rounded-lg px-3 py-2 text-center text-sm font-semibold ${
          available ? "bg-green-50 text-green-700" : "bg-red-50 text-[#b91c1c]"
        }`}
      >
        {available ? "✓ " : ""}
        {availabilityLabel(donor.last_donation_date)}
        {!available && left > 0 ? ` — পরের দান ${next ? formatDateBn(next.toISOString().slice(0, 10)) : ""}` : ""}
      </p>

      {userEmail && (
        <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
          <button
            onClick={handleDonated}
            disabled={busy}
            className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
          >
            <HeartHandshake className="h-4 w-4" /> আজ রক্ত দিয়েছেন
          </button>
          <Link
            to={`/add?id=${donor.id}`}
            className="flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200"
          >
            <Pencil className="h-4 w-4" /> সম্পাদনা
          </Link>
          <button
            onClick={handleDelete}
            disabled={busy}
            className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold ${
              confirmDelete ? "bg-red-700 text-white" : "bg-red-50 text-red-700 hover:bg-red-100"
            } disabled:opacity-50`}
          >
            <Trash2 className="h-4 w-4" /> {confirmDelete ? "নিশ্চিত মুছুন?" : "মুছুন"}
          </button>
        </div>
      )}
      {msg && <p className="mt-2 text-center text-sm text-green-700">{msg}</p>}
    </article>
  );
}
