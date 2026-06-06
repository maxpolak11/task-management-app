import type { User } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useState } from "react";

import { supabase } from "../lib/supabase";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
};
import { queryClient } from "../lib/queryClient";
import { useUIStore } from "../store/useUIStore";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // check if there is active session (user logged in)
    supabase.auth.getSession().then(({ data: { session } }) => {
      setLoading(false);
      if (session?.user?.id === user?.id) return;
      setUser(session?.user ?? null);
    });

    // listen to changes in auth (login/logout)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // logout
  const signOut = async () => {
    await supabase.auth.signOut();

    // 🔥 reset UI state
    useUIStore.getState().resetUI();

    // 🔥 reset server state (TanStack Query)
    queryClient.clear();
  };

  return (
    <AuthContext.Provider value={{ user, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
};
