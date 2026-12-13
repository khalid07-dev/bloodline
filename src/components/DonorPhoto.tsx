import { useState } from "react";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return parts.slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}

/**
 * ডোনারের গোল প্রোফাইল ছবি — আসল ফটো, round crop, object-cover,
 * হালকা রিং। ছবি লোড না হলে ভাঙা আইকন নয়, নামের অক্ষর দেখায়।
 */
export default function DonorPhoto({
  name,
  photoUrl,
  sizeClass,
  textClass,
}: {
  name: string;
  photoUrl: string | null;
  sizeClass: string;
  textClass: string;
}) {
  const [failed, setFailed] = useState(false);
  if (!photoUrl || failed) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pine-700 to-teal-600 font-bold text-white shadow ring-1 ring-amber-300 ${sizeClass} ${textClass}`}
      >
        {initials(name)}
      </span>
    );
  }
  return (
    <img
      src={photoUrl}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-full object-cover ring-1 ring-pine-200 ${sizeClass}`}
    />
  );
}
