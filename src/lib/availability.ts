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

export function nextEligibleDate(lastDonationDate: string | null | undefined): Date | null {
  if (!lastDonationDate) return null; // কখনো দেননি — এখনই দিতে পারবেন
  const last = startOfDay(new Date(lastDonationDate));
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
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "—";
  return bn(`${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`);
}

export function availabilityLabel(lastDonationDate: string | null | undefined): string {
  const left = daysLeft(lastDonationDate);
  if (left <= 0) return "এখন রক্ত দিতে পারবেন";
  return `আর ${bn(left)} দিন বাকি`;
}
