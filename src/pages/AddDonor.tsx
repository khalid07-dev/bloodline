import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Camera, HeartHandshake } from "lucide-react";
import {
  BLOOD_GROUPS, DISTRICTS, addDonor, fetchDonor, updateDonor, validatePhone,
  type BloodGroup, type DonorInput,
} from "../lib/donors";

function todayIso(): string {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}

/** ছবি ছোট করে (সর্বোচ্চ ২৫৬px) data URL বানায় — localStorage-এ জায়গা বাঁচে। */
function fileToThumb(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const size = 256;
      const scale = Math.min(1, size / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => reject(new Error("ছবি পড়া যায়নি"));
    img.src = url;
  });
}

const inputCls = "w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#be123c] focus:ring-1 focus:ring-[#be123c]";

export default function AddDonor() {
  const [params] = useSearchParams();
  const editId = params.get("id");
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [motherName, setMotherName] = useState("");
  const [altPhone, setAltPhone] = useState("");
  const [blood, setBlood] = useState<BloodGroup>("O+");
  const [district, setDistrict] = useState("রাজশাহী");
  const [address, setAddress] = useState("");
  const [lastDate, setLastDate] = useState("");
  const [neverDonated, setNeverDonated] = useState(true);
  const [count, setCount] = useState(0);
  const [photo, setPhoto] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(!editId);

  useEffect(() => {
    if (!editId) return;
    fetchDonor(editId).then((d) => {
      if (!d) { setLoaded(true); return; }
      setName(d.name);
      setPhone(d.phone);
      setFatherName(d.father_name ?? "");
      setMotherName(d.mother_name ?? "");
      setAltPhone(d.alt_phone ?? "");
      setBlood(d.blood_group);
      setDistrict(d.district || "রাজশাহী");
      setAddress(d.address);
      setNeverDonated(!d.last_donation_date);
      setLastDate(d.last_donation_date ?? "");
      setCount(d.donation_count);
      setPhoto(d.photo_url);
      setLoaded(true);
    });
  }, [editId]);

  const onPhoto = async (file: File | undefined) => {
    if (!file) return;
    try {
      setPhoto(await fileToThumb(file));
    } catch {
      setError("ছবিটি পড়া যায়নি — অন্য ছবি চেষ্টা করুন।");
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) { setError("নাম দিন।"); return; }
    const phoneErr = validatePhone(phone);
    if (phoneErr) { setError(phoneErr); return; }
    if (altPhone.trim()) {
      const altErr = validatePhone(altPhone);
      if (altErr) { setError(`বিকল্প নম্বর: ${altErr}`); return; }
      if (altPhone.trim() === phone.trim()) { setError("বিকল্প নম্বর মূল নম্বরের মতো হতে পারবে না।"); return; }
    }
    if (!neverDonated && !lastDate) { setError("শেষ রক্তদানের তারিখ দিন, অথবা ‘কখনো রক্ত দেননি’ বেছে নিন।"); return; }
    if (!neverDonated && lastDate > todayIso()) { setError("শেষ দানের তারিখ ভবিষ্যতের হতে পারে না।"); return; }

    const input: DonorInput = {
      name: name.trim(),
      phone: phone.trim(),
      father_name: fatherName.trim() || null,
      mother_name: motherName.trim() || null,
      alt_phone: altPhone.trim() || null,
      blood_group: blood,
      district,
      address: address.trim(),
      last_donation_date: neverDonated ? null : lastDate,
      donation_count: neverDonated ? 0 : Math.max(0, count),
      photo_url: photo,
    };
    setSaving(true);
    try {
      if (editId) await updateDonor(editId, input);
      else await addDonor(input);
      navigate("/donors");
    } catch (err) {
      setError(err instanceof Error ? err.message : "সংরক্ষণ করা যায়নি — আবার চেষ্টা করুন।");
    } finally {
      setSaving(false);
    }
  };

  if (!loaded) return <p className="py-16 text-center text-slate-500">লোড হচ্ছে…</p>;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-3xl font-extrabold text-slate-900">{editId ? "ডোনারের তথ্য সম্পাদনা" : "নতুন ডোনার যুক্ত করুন"}</h1>
      <p className="mt-1 text-slate-600">
        {editId ? "তথ্য বদলে সংরক্ষণ করুন।" : "অ্যাডমিন হিসেবে নতুন ডোনারের তথ্য পূরণ করুন।"}
      </p>

      <form onSubmit={submit} className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        {/* ছবি — শুধু ডিভাইস থেকে, কোনো URL ফিল্ড নেই */}
        <div className="flex items-center gap-4">
          {photo ? (
            <img src={photo} alt="ডোনারের ছবি" className="h-20 w-20 rounded-full object-cover ring-2 ring-rose-100" />
          ) : (
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-100 text-2xl font-bold text-[#be123c]">
              {name.trim() ? name.trim()[0] : "?"}
            </span>
          )}
          <div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => void onPhoto(e.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-bold text-[#be123c] hover:bg-rose-100"
            >
              <Camera className="h-4 w-4" /> {photo ? "ছবি বদলান" : "নিজের ছবি যুক্ত করুন"}
            </button>
            {photo && (
              <button type="button" onClick={() => setPhoto(null)} className="ml-2 text-sm text-slate-500 underline">
                ছবি সরান
              </button>
            )}
            <p className="mt-1 text-xs text-slate-400">ফোন/কম্পিউটার থেকে ছবি বেছে নিন। ছবি না দিলেও চলবে।</p>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">নাম *</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="আপনার নাম" className={inputCls} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">মোবাইল নম্বর *</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" className={inputCls} />
          <p className="mt-1 text-xs text-slate-400">প্রয়োজনে এই নম্বরে কল করা হবে।</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-bold text-slate-700">বাবার নাম</label>
            <input value={fatherName} onChange={(e) => setFatherName(e.target.value)} placeholder="বাবার নাম" className={inputCls} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-bold text-slate-700">মায়ের নাম</label>
            <input value={motherName} onChange={(e) => setMotherName(e.target.value)} placeholder="মায়ের নাম" className={inputCls} />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">বিকল্প মোবাইল নম্বর (ঐচ্ছিক)</label>
          <input value={altPhone} onChange={(e) => setAltPhone(e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" className={inputCls} />
          <p className="mt-1 text-xs text-slate-400">মূল নম্বরে না পেলে এই নম্বরে যোগাযোগ করা যাবে।</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-bold text-slate-700">ব্লাড গ্রুপ *</label>
            <select value={blood} onChange={(e) => setBlood(e.target.value as BloodGroup)} className={inputCls}>
              {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-bold text-slate-700">জেলা *</label>
            <select value={district} onChange={(e) => setDistrict(e.target.value)} className={inputCls}>
              {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">ঠিকানা / এলাকা</label>
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="যেমন: বিনোদপুর বাজার, রাজশাহী" className={inputCls} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">শেষ রক্তদান</label>
          <label className="mb-2 flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
            <input type="checkbox" checked={neverDonated} onChange={(e) => setNeverDonated(e.target.checked)} className="h-4 w-4 accent-[#be123c]" />
            কখনো রক্ত দেননি
          </label>
          {!neverDonated && (
            <input type="date" value={lastDate} max={todayIso()} onChange={(e) => setLastDate(e.target.value)} className={inputCls} />
          )}
          <p className="mt-1 text-xs text-slate-400">শেষ দানের ১২০ দিন পর আবার রক্ত দেওয়া যায় — সাইট নিজে হিসাব করে দেখাবে।</p>
        </div>

        {!neverDonated && (
          <div>
            <label className="mb-1 block text-sm font-bold text-slate-700">মোট কতবার রক্ত দিয়েছেন?</label>
            <input type="number" min={0} max={100} value={count} onChange={(e) => setCount(Number(e.target.value))} className={inputCls} />
          </div>
        )}

        {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-semibold text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#be123c] py-3 font-bold text-white hover:bg-[#9f1239] disabled:opacity-50"
        >
          <HeartHandshake className="h-5 w-5" /> {saving ? "সংরক্ষণ হচ্ছে…" : editId ? "পরিবর্তন সংরক্ষণ করুন" : "নতুন ডোনার যুক্ত করুন"}
        </button>
      </form>
    </div>
  );
}
