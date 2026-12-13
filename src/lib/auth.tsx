import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase, isConfigured } from "./supabase";

interface AuthState {
  configured: boolean;
  userEmail: string | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signInWithGoogle: () => Promise<string | null>;
  signOut: () => Promise<void>;
}

const AuthCtx = createContext<AuthState>({
  configured: isConfigured,
  userEmail: null,
  loading: true,
  signIn: async () => "Supabase সেটআপ করা হয়নি",
  signInWithGoogle: async () => "Supabase সেটআপ করা হয়নি",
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

  const signIn = async (email: string, password: string): Promise<string | null> => {
    if (!supabase) return "Supabase সেটআপ করা হয়নি — অ্যাডমিন লগইন আপাতত বন্ধ আছে।";
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return error ? error.message : null;
  };

  const signInWithGoogle = async (): Promise<string | null> => {
    if (!supabase) return "Supabase সেটআপ করা হয়নি — অ্যাডমিন লগইন আপাতত বন্ধ আছে।";
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/donors` },
    });
    return error ? error.message : null;
  };

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
    setUserEmail(null);
  };

  return (
    <AuthCtx.Provider value={{ configured: isConfigured, userEmail, loading, signIn, signInWithGoogle, signOut }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  return useContext(AuthCtx);
}
