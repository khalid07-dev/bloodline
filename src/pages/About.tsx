import { Link } from "react-router-dom";
import { Droplets, HeartHandshake, ShieldCheck, Clock, Users } from "lucide-react";

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-3xl font-extrabold text-slate-900">আমাদের সম্পর্কে</h1>

      <section className="mt-6 rounded-2xl bg-pine-50 p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold text-pine-700">
          <Droplets className="h-6 w-6" /> ব্লাডলাইন কী?
        </h2>
        <p className="mt-2 leading-relaxed text-slate-700">
          ব্লাডলাইন অ্যাডমিনের পরিচালিত রক্তদাতাদের তালিকা। জরুরি মুহূর্তে
          অ্যাডমিন যেন দ্রুত নিজের এলাকার উপলব্ধ রক্তদাতাকে খুঁজে পান — সেই লক্ষ্যেই এই সাইট। এখানে কোনো
          মধ্যস্থতাকারী নেই, কোনো ফি নেই; ডোনারের ফোন নম্বরে সরাসরি কল করেই যোগাযোগ করা যায়।
        </p>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold text-slate-900">কেন রক্ত দেবেন?</h2>
        <ul className="mt-3 space-y-3">
          {[
            "এক ব্যাগ রক্ত তিনজন পর্যন্ত রোগীর জীবন বাঁচাতে পারে।",
            "নিয়মিত রক্তদানে শরীরে নতুন রক্তকণিকা তৈরি হয় — দাতার জন্যও উপকারী।",
            "দুর্ঘটনা, অস্ত্রোপচার, থ্যালাসেমিয়া ও ক্যানসার রোগীদের প্রতিদিন রক্তের প্রয়োজন হয়।",
          ].map((t) => (
            <li key={t} className="flex gap-2 rounded-xl border border-slate-200 p-4">
              <HeartHandshake className="h-5 w-5 shrink-0 text-pine-700" />
              <span className="text-slate-700">{t}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold text-slate-900">কে রক্ত দিতে পারবেন?</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            { icon: Users, t: "বয়স ১৮–৬০ বছর", d: "সুস্থ প্রাপ্তবয়স্ক যে কেউ দিতে পারেন।" },
            { icon: Clock, t: "১২০ দিনের ব্যবধান", d: "শেষ দানের ১২০ দিন পর আবার দেওয়া যায়।" },
            { icon: ShieldCheck, t: "সুস্থ থাকতে হবে", d: "জ্বর, সংক্রমণ বা বড় অসুখ থাকলে দেওয়া যাবে না।" },
          ].map((c) => (
            <div key={c.t} className="rounded-xl border border-slate-200 p-4 text-center">
              <c.icon className="mx-auto h-7 w-7 text-pine-700" />
              <p className="mt-2 font-bold text-slate-900">{c.t}</p>
              <p className="mt-1 text-sm text-slate-600">{c.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-500">
          রক্ত দেওয়ার আগে হাসপাতাল/ব্লাড ব্যাংক আপনার স্বাস্থ্য পরীক্ষা করে নেবে — তাদের সিদ্ধান্তই চূড়ান্ত।
        </p>
      </section>

      <section className="mt-6 rounded-2xl bg-gradient-to-r from-pine-800 to-teal-700 p-6 text-center text-white">
        <h2 className="text-xl font-bold">ডোনার যুক্ত করুন</h2>
        <p className="mt-1 opacity-90">অ্যাডমিন নতুন ডোনার যুক্ত করলে তালিকা সবসময় হালনাগাদ থাকে।</p>
        <Link to="/add" className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 font-bold text-pine-700">
          <HeartHandshake className="h-5 w-5" /> নতুন ডোনার যুক্ত করুন
        </Link>
      </section>

      <section className="mt-6 text-center text-sm text-slate-500">
        <p>যোগাযোগ: ব্লাডলাইন — রক্তদান, জীবনদান</p>
      </section>
    </div>
  );
}
