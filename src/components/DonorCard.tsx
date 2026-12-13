import { Link } from "react-router-dom";
import { CheckCircle2, Clock, Droplets, MapPin, Phone } from "lucide-react";
import type { Donor } from "../lib/donors";
import { availabilityLabel, bn, isAvailable } from "../lib/availability";
import DonorPhoto from "./DonorPhoto";

/**
 * চিকন তালিকার এক সারি — ছবি, নাম + ফোন, মোট দান, ঠিকানা;
 * ডানে ব্লাড-গ্রুপ ব্যাজ, স্ট্যাটাস পিল, "কল করুন" বোতাম।
 * নামে ক্লিক করলে ডোনারের প্রোফাইল খোলে। শেষ দান / পরের দান /
 * "আজ রক্ত দিয়েছেন" / সম্পাদনা / মুছুন — এগুলো এখন প্রোফাইলে।
 */
export default function DonorCard({ donor, tone }: { donor: Donor; tone?: boolean }) {
  const available = isAvailable(donor.last_donation_date);

  return (
    <article
      className={`rounded-2xl border shadow-sm transition hover:shadow-md hover:shadow-rose-200/60 ${
        tone ? "border-rose-100 bg-rose-50/60" : "border-rose-100 bg-white"
      } ${available ? "ring-1 ring-emerald-100" : ""}`}
    >
      <div className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
        {/* গোল ছবি — আসল ফটো, না থাকলে নামের অক্ষর */}
        <DonorPhoto name={donor.name} photoUrl={donor.photo_url} sizeClass="h-14 w-14" textClass="text-lg" />

        {/* নাম + ফোন / মোট দান / ঠিকানা */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <Link
              to={`/donors/${donor.id}`}
              className="truncate text-base font-extrabold text-slate-900 hover:text-rose-700 hover:underline sm:text-lg"
            >
              {donor.name}
            </Link>
            <a
              href={`tel:${donor.phone}`}
              className="flex items-center gap-1 text-sm font-bold text-slate-800 hover:text-rose-700"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-rose-600" /> {bn(donor.phone)}
            </a>
          </div>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-600">
            <Droplets className="h-3.5 w-3.5 shrink-0 text-rose-500" />
            মোট {bn(donor.donation_count)} বার দান করেছেন
          </p>
          {donor.district && (
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" /> {donor.district}
              {donor.address ? `, ${donor.address}` : ""}
            </p>
          )}
        </div>

        {/* ডানে: ব্লাড গ্রুপ + স্ট্যাটাস + কল করুন */}
        <div className="flex shrink-0 flex-col items-end gap-1.5 sm:flex-row sm:items-center sm:gap-2">
          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-[#dc2626] px-3 py-1 text-sm font-extrabold text-white shadow-sm">
              {donor.blood_group}
            </span>
            <span
              className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold shadow-sm ${
                available ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#fef3c7] text-amber-800"
              }`}
            >
              {available ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
              {availabilityLabel(donor.last_donation_date)}
            </span>
          </div>
          <a
            href={`tel:${donor.phone}`}
            className="flex items-center justify-center gap-1.5 rounded-full bg-[#15803d] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#166534]"
          >
            <Phone className="h-4 w-4" /> কল করুন
          </a>
        </div>
      </div>
    </article>
  );
}
