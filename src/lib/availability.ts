// রক্তদানের উপযোগিতা — একটাই নিয়ম, সব পেজে একই helper ব্যবহার হয়।
// নিয়ম: শেষ রক্তদানের ১২০ দিন পর আবার রক্ত দেওয়া যায়।
// কখনো রক্ত না দিলে এখনই উপযোগী।

export const DONATION_GAP_DAYS = 120;

const DAY_MS = 24 * 60 * 60 * 1000;

function startOfDay(d: Date): Date {
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  return c;
}

function parseDateLocal(dateStr: string): Date | null {
  // "YYYY-MM-DD" — UTC হিসেবে parse করলে ঢাকার চেয়ে পেছনের টাইমজোনে
  // আগের দিন দেখায়। তাই বছর-মাস-দিন ভেঙে লোকাল তারিখ বানানো হয়।
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr.trim());
  if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const d = new Date(dateStr);
  return Number.isNaN(d.getTime()) ? null : startOfDay(d);
}

export function nextEligibleDate(lastDonationDate: string | null | undefined): Date | null {
  if (!lastDonationDate) return null; // কখনো দেননি — এখনই দিতে পারবেন
  const last = parseDateLocal(lastDonationDate);
  if (!last) return null;
  return new Date(last.getTime() + DONATION_GAP_DAYS * DAY_MS);
}

/** আজ থেকে আর কতদিন বাকি (০ মানে এখনই উপযোগী)। */
export function daysLeft(lastDonationDate: string | null | undefined): number {
  const next = nextEligibleDate(lastDonationDate);
  if (!next) return 0;
  const diff = Math.ceil((startOfDay(next).getTime() - startOfDay(new Date()).getTime()) / DAY_MS);
  return Math.max(0, diff);
}

export function isAvailable(lastDonationDate: string | null | undefined): boolean {
  return daysLeft(lastDonationDate) <= 0;
}

// ---------- বাংলা সংখ্যা ও তারিখ ----------

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export function bn(n: number | string): string {
  return String(n).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

export function formatDateBn(dateStr: string | null | undefined): string {
  if (!dateStr) return "এখনো দেননি";
  const d = parseDateLocal(dateStr);
  if (!d) return "—";
  return bn(`${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`);
}

/** Date অবজেক্ট থেকে সরাসরি বাংলা তারিখ — toISOString() ব্যবহার করবেন না,
    কারণ UTC-তে বদলালে ঢাকার সময়ে আগের দিন দেখাতে পারে। */
export function formatDateObj(d: Date | null | undefined): string {
  if (!d) return "—";
  return bn(`${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`);
}

/** Status label — English only, as shown on donor rows everywhere. */
export function availabilityLabel(lastDonationDate: string | null | undefined): string {
  const left = daysLeft(lastDonationDate);
  if (left <= 0) return "Available";
  if (left === 1) return "1 Day Left";
  return `${left} Days Left`;
}
