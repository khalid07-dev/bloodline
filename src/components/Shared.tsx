import { Link } from "react-router-dom";
import { Droplets, HeartHandshake, Search, Users } from "lucide-react";

export const EMPTY_DONOR_TEXT = "এখনো কোনো ডোনার নেই — প্রথম ডোনার হিসেবে যুক্ত হোন";

export function EmptyState({ text = EMPTY_DONOR_TEXT }: { text?: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-red-200 bg-red-50 px-6 py-12 text-center">
      <Droplets className="mx-auto h-10 w-10 text-[#b91c1c]" />
      <p className="mt-3 text-lg font-semibold text-slate-800">{text}</p>
      <Link
        to="/add"
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#991b1b]"
      >
        <HeartHandshake className="h-4 w-4" /> ডোনার হিসেবে যুক্ত হোন
      </Link>
    </div>
  );
}

export function LoadingState() {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-slate-500">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-red-200 border-t-[#b91c1c]" />
      লোড হচ্ছে…
    </div>
  );
}

export function SearchIcon() {
  return <Search className="h-4 w-4" />;
}

export function UsersIcon() {
  return <Users className="h-4 w-4" />;
}
