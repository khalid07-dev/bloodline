import { Link } from "react-router-dom";
import { Droplets, HeartHandshake, Search, Users } from "lucide-react";

export const EMPTY_DONOR_TEXT = "এখনো কোনো ডোনার নেই — প্রথম ডোনার যুক্ত করুন";

export function EmptyState({ text = EMPTY_DONOR_TEXT }: { text?: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-pine-200 bg-pine-50 px-6 py-12 text-center">
      <Droplets className="mx-auto h-10 w-10 text-[#dc2626]" />
      <p className="mt-3 text-lg font-semibold text-slate-800">{text}</p>
      <Link
        to="/add"
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-pine-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-pine-800"
      >
        <HeartHandshake className="h-4 w-4" /> ডোনার যুক্ত করুন
      </Link>
    </div>
  );
}

export function LoadingState() {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-slate-500">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-pine-200 border-t-pine-700" />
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
