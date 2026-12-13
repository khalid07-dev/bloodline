import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Droplets,
  Hash,
  MapPin,
  Phone,
  Trash2,
  Pencil,
  HeartHandshake,
} from "lucide-react";
import type { Donor } from "../lib/donors";
import { deleteDonor, markDonatedToday } from "../lib/donors";
import { availabilityLabel, bn, formatDateBn, formatDateObj, isAvailable, nextEligibleDate } from "../lib/availability";
import { useAuth } from "../lib/auth";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return parts.slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}

/**
 * লম্বা তালিকার এক সারি — রেফারেন্স ছবির মতো:
 * গোল ছবি, নাম + ফোন + ঠিকানা, লাল ব্লাড-গ্রুপ ব্যাজ,
 * সবুজ/অ্যাম্বার স্ট্যাটাস পিল, সবুজ "কল করুন" বোতাম।
 */
export default function DonorCard({ donor, onChanged, tone }: { donor: Donor; onChanged: () => void; tone?: boolean }) {
  const { userEmail } = useAuth();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const available = isAvailable(donor.last_donation_date);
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
      className={`rounded-2xl border shadow-sm transition hover:shadow-lg hover:shadow-rose-200/60 ${
        tone ? "border-rose-100 bg-rose-50/60" : "border-rose-100 bg-white"
      } ${available ? "ring-1 ring-emerald-100" : ""}`}
    >
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
        {/* গোল ছবি — লাল রিং */}
        {donor.photo_url ? (
          <img
            src={donor.photo_url}
            alt={donor.name}
            className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-rose-400"
          />
        ) : (
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-800 to-red-600 text-2xl font-bold text-white shadow ring-2 ring-rose-300">
            {initials(donor.name)}
          </span>
        )}

        {/* নাম + ফোন + ঠিকানা */}
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">{donor.name}</h3>
          <a
            href={`tel:${donor.phone}`}
            className="mt-1 flex items-center gap-1.5 text-base font-bold text-slate-800 hover:text-rose-700"
          >
            <Phone className="h-4 w-4 shrink-0 text-rose-600" /> {bn(donor.phone)}
          </a>
          {donor.district && (
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin className="h-4 w-4 shrink-0 text-slate-400" /> {donor.district}
              {donor.address ? `, ${donor.address}` : ""}
            </p>
          )}
        </div>

        {/* ব্লাড গ্রুপ — লাল পিল */}
        <span className="shrink-0 self-start rounded-full bg-[#dc2626] px-4 py-1.5 text-base font-extrabold text-white shadow-sm sm:self-auto">
          {donor.blood_group}
        </span>

        {/* স্ট্যাটাস পিল — সবুজ Available / অ্যাম্বার N Days Left */}
        <span
          className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold shadow-sm ${
            available ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#fef3c7] text-amber-800"
          }`}
        >
          {available ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
          {availabilityLabel(donor.last_donation_date)}
        </span>

        {/* কল করুন — সবুজ বোতাম */}
        <a
          href={`tel:${donor.phone}`}
          className="flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#15803d] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#166534]"
        >
          <Phone className="h-4 w-4" /> কল করুন
        </a>
      </div>

      {/* তথ্য + অ্যাডমিন কাজ */}
      <div className="flex flex-col gap-3 border-t border-rose-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
          <span className="flex items-center gap-1.5 text-slate-600">
            <Calendar className="h-4 w-4 text-rose-500" />
            শেষ দান: <b className="text-slate-800">{formatDateBn(donor.last_donation_date)}</b>
          </span>
          <span className="flex items-center gap-1.5 text-slate-600">
            <Droplets className="h-4 w-4 text-rose-500" />
            মোট দান: <b className="text-slate-800">{bn(donor.donation_count)} বার</b>
          </span>
          <span className="flex items-center gap-1.5 text-slate-600">
            <Hash className="h-4 w-4 text-rose-500" />
            পরের দান: <b className="text-slate-800">{next ? formatDateObj(next) : "যেকোনো সময়"}</b>
          </span>
        </div>

        {userEmail && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleDonated}
              disabled={busy}
              className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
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
                confirmDelete ? "bg-red-700 text-white" : "bg-rose-50 text-red-700 hover:bg-rose-100"
              } disabled:opacity-50`}
            >
              <Trash2 className="h-4 w-4" /> {confirmDelete ? "নিশ্চিত মুছুন?" : "মুছুন"}
            </button>
          </div>
        )}
      </div>
      {msg && <p className="border-t border-rose-100 px-5 py-2 text-center text-sm font-semibold text-emerald-700">{msg}</p>}
    </article>
  );
}
