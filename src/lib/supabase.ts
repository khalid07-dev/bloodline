import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

// Supabase না থাকলেও সাইট পুরোপুরি চলবে — ডেটা তখন ব্রাউজারের
// localStorage-এ সংরক্ষিত হয় (দেখুন lib/donors.ts)।
export const isConfigured = Boolean(url && key);
export const supabase = isConfigured ? createClient(url!, key!) : null;
