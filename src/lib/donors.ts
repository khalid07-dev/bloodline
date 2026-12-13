import { supabase, isConfigured } from "./supabase";
import { daysLeft } from "./availability";

export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";
export const BLOOD_GROUPS: BloodGroup[] = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export interface Donor {
  id: string;
  name: string;
  phone: string;
  blood_group: BloodGroup;
  district: string;
  address: string;
  last_donation_date: string | null;
  donation_count: number;
  photo_url: string | null;
  father_name: string | null;
  mother_name: string | null;
  alt_phone: string | null;
  created_at: string;
}

export interface DonorInput {
  name: string;
  phone: string;
  blood_group: BloodGroup;
  district: string;
  address: string;
  last_donation_date: string | null;
  donation_count: number;
  photo_url: string | null;
  father_name: string | null;
  mother_name: string | null;
  alt_phone: string | null;
}

export const DISTRICTS = [
  "ঢাকা", "চট্টগ্রাম", "রাজশাহী", "খুলনা", "বরিশাল", "সিলেট", "রংপুর", "ময়মনসিংহ",
  "কুমিল্লা", "নারায়ণগঞ্জ", "গাজীপুর", "বগুড়া", "দিনাজপুর", "নোয়াখালী",
  "ফরিদপুর", "যশোর", "কুষ্টিয়া", "পাবনা", "নাটোর", "চাঁপাইনবাবগঞ্জ", "নওগাঁ",
  "সিরাজগঞ্জ", "টাঙ্গাইল", "জামালপুর", "শেরপুর", "নেত্রকোণা", "কিশোরগঞ্জ",
  "ব্রাহ্মণবাড়িয়া", "চাঁদপুর", "লক্ষ্মীপুর", "ফেনী", "কক্সবাজার", "বান্দরবান",
  "রাঙামাটি", "খাগড়াছড়ি", "সাতক্ষীরা", "বাগেরহাট", "ঝিনাইদহ", "মাগুরা",
  "চুয়াডাঙ্গা", "মেহেরপুর", "নড়াইল", "গোপালগঞ্জ", "মাদারীপুর", "শরীয়তপুর",
  "মুন্সিগঞ্জ", "মানিকগঞ্জ", "নরসিংদী", "ভোলা", "পটুয়াখালী", "পিরোজপুর",
  "ঝালকাঠি", "বরগুনা", "হবিগঞ্জ", "মৌলভীবাজার", "সুনামগঞ্জ", "কুড়িগ্রাম",
  "লালমনিরহাট", "নীলফামারী", "গাইবান্ধা", "ঠাকুরগাঁও", "পঞ্চগড়", "জয়পুরহাট",
  "অন্যান্য",
];

// ---------- localStorage ফলব্যাক (Supabase না থাকলে) ----------
// কোনো নমুনা/ভুয়া ডোনার কখনোই এখানে ঢোকানো হয় না — শুধু ব্যবহারকারীর
// নিজের যুক্ত করা ডেটাই থাকে। খালি থাকলে তালিকা খালিই দেখাবে।
const LS_KEY = "bloodline_donors_v1";

function lsRead(): Donor[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Donor[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function lsWrite(donors: Donor[]): void {
  localStorage.setItem(LS_KEY, JSON.stringify(donors));
}

function toDonor(row: Record<string, unknown>): Donor {
  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    phone: String(row.phone ?? ""),
    blood_group: row.blood_group as BloodGroup,
    district: String(row.district ?? ""),
    address: String(row.address ?? ""),
    last_donation_date: (row.last_donation_date as string | null) ?? null,
    donation_count: Number(row.donation_count ?? 0),
    photo_url: (row.photo_url as string | null) ?? null,
    father_name: (row.father_name as string | null) ?? null,
    mother_name: (row.mother_name as string | null) ?? null,
    alt_phone: (row.alt_phone as string | null) ?? null,
    created_at: String(row.created_at ?? new Date().toISOString()),
  };
}

export async function fetchDonors(): Promise<Donor[]> {
  if (isConfigured && supabase) {
    const { data, error } = await supabase
      .from("blood_donors")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((r) => toDonor(r as Record<string, unknown>));
  }
  return lsRead().slice().sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function fetchDonor(id: string): Promise<Donor | null> {
  if (isConfigured && supabase) {
    const { data, error } = await supabase.from("blood_donors").select("*").eq("id", id).single();
    if (error) return null;
    return data ? toDonor(data as Record<string, unknown>) : null;
  }
  return lsRead().find((d) => d.id === id) ?? null;
}

export async function addDonor(input: DonorInput): Promise<Donor> {
  if (isConfigured && supabase) {
    const { data, error } = await supabase.from("blood_donors").insert(input).select().single();
    if (error) throw error;
    return toDonor(data as Record<string, unknown>);
  }
  const donor: Donor = {
    ...input,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };
  lsWrite([donor, ...lsRead()]);
  return donor;
}

export async function updateDonor(id: string, patch: Partial<DonorInput>): Promise<Donor> {
  if (isConfigured && supabase) {
    const { data, error } = await supabase.from("blood_donors").update(patch).eq("id", id).select().single();
    if (error) throw error;
    return toDonor(data as Record<string, unknown>);
  }
  const donors = lsRead();
  const idx = donors.findIndex((d) => d.id === id);
  if (idx < 0) throw new Error("ডোনার পাওয়া যায়নি");
  donors[idx] = { ...donors[idx], ...patch };
  lsWrite(donors);
  return donors[idx];
}

export async function deleteDonor(id: string): Promise<void> {
  if (isConfigured && supabase) {
    const { error } = await supabase.from("blood_donors").delete().eq("id", id);
    if (error) throw error;
    return;
  }
  lsWrite(lsRead().filter((d) => d.id !== id));
}

/** আজ রক্ত দিয়েছেন: শেষ দানের তারিখ আজ, মোট দান +১। */
export async function markDonatedToday(donor: Donor): Promise<Donor> {
  const today = new Date();
  const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(
    today.getDate()
  ).padStart(2, "0")}`;
  return updateDonor(donor.id, {
    last_donation_date: iso,
    donation_count: donor.donation_count + 1,
  });
}

/** একটাই সাজানোর নিয়ম, দুই পেজেই একই — days_left আগে, তারপর সবচেয়ে
    পুরনো শেষ দান, কখনো না দিলে সবার আগে, শেষে নাম অনুযায়ী। */
export function sortByDaysLeft(donors: Donor[]): Donor[] {
  return [...donors].sort((a, b) => {
    const dl = daysLeft(a.last_donation_date) - daysLeft(b.last_donation_date);
    if (dl !== 0) return dl;
    const da = a.last_donation_date;
    const db = b.last_donation_date;
    if (!da && !db) {
      // দুজনেই কখনো দেননি — নামে যাওয়া যাক
    } else if (!da) {
      return -1; // কখনো দেননি — সবার আগে
    } else if (!db) {
      return 1;
    } else {
      const byDate = da.localeCompare(db); // YYYY-MM-DD — সবচেয়ে পুরনো আগে
      if (byDate !== 0) return byDate;
    }
    return a.name.localeCompare(b.name, "bn");
  });
}

export function validatePhone(phone: string): string | null {
  const p = phone.trim();
  if (!/^01[3-9]\d{8}$/.test(p)) return "সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)";
  return null;
}
