import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase, isConfigured } from "./supabase";

// ব্লাডলাইন বন্ধ সিস্টেম — শুধু একজন অ্যাডমিন।
// লগইনে ইউজার আইডি "admin" দিলে তা ভেতরে অ্যাডমিনের ইমেইলে বদলে যায়।
export const ADMIN_USER_ID = "admin";
export const ADMIN_EMAIL = "sabbirviraj30@gmail.com";

interface AuthState {
  configured: boolean;
  userEmail: string | null;
  loading: boolean;
  signIn: (userId: string, password: string) => Promise<string | null>;
  signInWithGoogle: () => Promise<string | null>;
  changePassword: (newPassword: string) => Promise<string | null>;
  signOut: () => Promise<void>;
}

const AuthCtx = createContext<AuthState>({
  configured: isConfigured,
  userEmail: null,
  loading: true,
  signIn: async () => "Supabase সেটআপ করা হয়নি",
  signInWithGoogle: async () => "Supabase সেটআপ করা হয়নি",
  changePassword: async () => "Supabase সেটআপ করা হয়নি",
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setUserEmail(data.session?.user?.email ?? null);
      setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUserEmail(session?.user?.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const signIn = async (userId: string, password: string): Promise<string | null> => {
    if (!supabase) return "Supabase সেটআপ করা হয়নি — অ্যাডমিন লগইন আপাতত বন্ধ আছে।";
    const id = userId.trim();
    // ইউজার আইডি "admin" → অ্যাডমিন ইমেইল; পূর্ণ ইমেইল দিলে সেটাই ব্যবহৃত হয়।
    let email: string;
    if (id === ADMIN_USER_ID) email = ADMIN_EMAIL;
    else if (id.includes("@")) email = id;
    else return "ইউজার আইডি ভুল — শুধু অ্যাডমিন লগইন করতে পারবেন।";
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return error ? error.message : null;
  };

  // Google লগইনের কোড রাখা আছে, কিন্তু ব্যবহারকারী আপাতত স্থগিত রেখেছেন —
  // লগইন পেজে Google বোতাম দেখানো হয় না।
  const signInWithGoogle = async (): Promise<string | null> => {
    if (!supabase) return "Supabase সেটআপ করা হয়নি — অ্যাডমিন লগইন আপাতত বন্ধ আছে।";
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/donors` },
    });
    return error ? error.message : null;
  };

  const changePassword = async (newPassword: string): Promise<string | null> => {
    if (!supabase) return "Supabase সেটআপ করা হয়নি।";
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    return error ? error.message : null;
  };

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
    setUserEmail(null);
  };

  return (
    <AuthCtx.Provider value={{ configured: isConfigured, userEmail, loading, signIn, signInWithGoogle, changePassword, signOut }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  return useContext(AuthCtx);
}
