import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Droplets,
  Hash,
  HeartHandshake,
  MapPin,
  Pencil,
  Phone,
  Trash2,
  User,
  Users,
} from "lucide-react";
import {
  deleteDonor,
  fetchDonor,
  markDonatedToday,
  type Donor,
} from "../lib/donors";
import {
  availabilityLabel,
  bn,
  daysLeft,
  formatDateBn,
  formatDateObj,
  isAvailable,
  nextEligibleDate,
} from "../lib/availability";
import DonorPhoto from "../components/DonorPhoto";
import { LoadingState } from "../components/Shared";

function DetailRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-rose-50/70 px-4 py-3">
      <span className="mt-0.5 text-rose-600">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{label}</p>
        <div className="mt-0.5 font-semibold text-slate-800">{children}</div>
      </div>
    </div>
  );
}

/** ডোনারের প্রোফাইল — অ্যাডমিন-শুধু। নামে ক্লিক করে এখানে আসা যায়। */
export default function DonorProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [donor, setDonor] = useState<Donor | null>(null);
  const [loading, setLoading] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchDonor(id)
      .then((d) => setDonor(d))
      .catch(() => setDonor(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingState />;

  if (!donor) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-xl font-bold text-slate-800">ডোনার পাওয়া যায়নি</p>
        <p className="mt-1 text-slate-500">এই ডোনারের তথ্য মুছে ফেলা হয়ে থাকতে পারে।</p>
        <Link
          to="/donors"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#be123c] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#9f1239]"
        >
          <ArrowLeft className="h-4 w-4" /> সব ডোনার দেখুন
        </Link>
      </div>
    );
  }

  const available = isAvailable(donor.last_donation_date);
  const next = nextEligibleDate(donor.last_donation_date);

  const handleDonated = async () => {
    setBusy(true);
    try {
      const updated = await markDonatedToday(donor);
      setDonor(updated);
      setMsg("ধন্যবাদ! আজকের রক্তদান সংরক্ষণ করা হয়েছে।");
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
      navigate("/donors");
    } catch {
      setMsg("মুছতে সমস্যা হয়েছে — আবার চেষ্টা করুন।");
      setConfirmDelete(false);
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link
        to="/donors"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-500 hover:text-rose-700"
      >
        <ArrowLeft className="h-4 w-4" /> সব ডোনার
      </Link>

      {/* পরিচয় — বড় গোল ছবি, নাম, ব্যাজ */}
      <div className="mt-4 rounded-2xl border border-rose-100 bg-white p-6 text-center shadow-sm sm:p-8">
        <div className="flex justify-center">
          <DonorPhoto name={donor.name} photoUrl={donor.photo_url} sizeClass="h-32 w-32" textClass="text-4xl" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">{donor.name}</h1>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full bg-[#dc2626] px-4 py-1.5 text-base font-extrabold text-white shadow-sm">
            {donor.blood_group}
          </span>
          <span
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold shadow-sm ${
              available ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#fef3c7] text-amber-800"
            }`}
          >
            {available ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
            {availabilityLabel(donor.last_donation_date)}
          </span>
        </div>
        <p className="mt-3 text-sm text-slate-500">
          {available
            ? "এই ডোনার এখন রক্ত দেওয়ার জন্য প্রস্তুত।"
            : next
              ? `পরের দান: ${formatDateObj(next)} — আর ${bn(daysLeft(donor.last_donation_date))} দিন বাকি`
              : "এই ডোনার এখন রক্ত দেওয়ার জন্য প্রস্তুত।"}
        </p>
      </div>

      {/* বিস্তারিত তথ্য */}
      <div className="mt-4 grid gap-3 rounded-2xl border border-rose-100 bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-6">
        <DetailRow icon={<Phone className="h-5 w-5" />} label="মোবাইল নম্বর">
          <a href={`tel:${donor.phone}`} className="text-rose-700 hover:underline">
            {bn(donor.phone)}
          </a>
          <a
            href={`tel:${donor.phone}`}
            className="ml-3 inline-flex items-center gap-1 rounded-full bg-[#15803d] px-3 py-1 text-xs font-bold text-white hover:bg-[#166534]"
          >
            <Phone className="h-3 w-3" /> কল করুন
          </a>
        </DetailRow>
        {donor.alt_phone && (
          <DetailRow icon={<Phone className="h-5 w-5" />} label="বিকল্প মোবাইল নম্বর">
            <a href={`tel:${donor.alt_phone}`} className="text-rose-700 hover:underline">
              {bn(donor.alt_phone)}
            </a>
            <a
              href={`tel:${donor.alt_phone}`}
              className="ml-3 inline-flex items-center gap-1 rounded-full bg-[#15803d] px-3 py-1 text-xs font-bold text-white hover:bg-[#166534]"
            >
              <Phone className="h-3 w-3" /> কল করুন
            </a>
          </DetailRow>
        )}
        <DetailRow icon={<User className="h-5 w-5" />} label="বাবার নাম">
          {donor.father_name || "—"}
        </DetailRow>
        <DetailRow icon={<Users className="h-5 w-5" />} label="মায়ের নাম">
          {donor.mother_name || "—"}
        </DetailRow>
        <DetailRow icon={<MapPin className="h-5 w-5" />} label="জেলা">
          {donor.district || "—"}
        </DetailRow>
        <DetailRow icon={<MapPin className="h-5 w-5" />} label="ঠিকানা / এলাকা">
          {donor.address || "—"}
        </DetailRow>
        <DetailRow icon={<Droplets className="h-5 w-5" />} label="ব্লাড গ্রুপ">
          {donor.blood_group}
        </DetailRow>
        <DetailRow icon={<Calendar className="h-5 w-5" />} label="শেষ রক্তদান">
          {formatDateBn(donor.last_donation_date)}
        </DetailRow>
        <DetailRow icon={<Hash className="h-5 w-5" />} label="মোট রক্তদান">
          {bn(donor.donation_count)} বার
        </DetailRow>
        <DetailRow icon={<Calendar className="h-5 w-5" />} label="পরের দান">
          {next ? formatDateObj(next) : "যেকোনো সময়"}
        </DetailRow>
      </div>

      {/* অ্যাডমিন কাজ — শুধু প্রোফাইলে */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={handleDonated}
          disabled={busy}
          className="flex items-center gap-1.5 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
        >
          <HeartHandshake className="h-4 w-4" /> আজ রক্ত দিয়েছেন
        </button>
        <Link
          to={`/add?id=${donor.id}`}
          className="flex items-center gap-1.5 rounded-full bg-slate-100 px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-200"
        >
          <Pencil className="h-4 w-4" /> সম্পাদনা
        </Link>
        <button
          onClick={handleDelete}
          disabled={busy}
          className={`flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold disabled:opacity-50 ${
            confirmDelete ? "bg-red-700 text-white" : "bg-rose-50 text-red-700 hover:bg-rose-100"
          }`}
        >
          <Trash2 className="h-4 w-4" /> {confirmDelete ? "নিশ্চিত মুছুন?" : "মুছুন"}
        </button>
      </div>
      {msg && (
        <p className="mt-3 rounded-lg bg-emerald-50 px-4 py-2 text-center text-sm font-semibold text-emerald-700">
          {msg}
        </p>
      )}
    </div>
  );
}
