// userProfile state for display name, email and avatar

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { supabase } from "../../src/lib/supabase";
import { useAuth } from "./AuthContext";

interface UserData {
  email: string | undefined;
  display_name: string | null;
  avatar_url: string | null;
  id: string | null;
}

interface UserContextType {
  userProfile: UserData | null;
  userLoading: boolean;
  refreshUser: () => Promise<void>; // Function to refresh user after making changes
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [userProfile, setUserProfile] = useState<UserData | null>(null);
  const [userLoading, setUserLoading] = useState(true);
  const currentUserIdRef = useRef<string | null>(null);
  const { user } = useAuth();

  const fetchUser = useCallback(async () => {
    if (!user?.id) return;
    if (currentUserIdRef.current === user.id) return;

    setUserLoading(true);

    const { data: profile, error } = await supabase
      .from("profiles")
      .select("display_name, avatar_url")
      .eq("id", user.id)
      .maybeSingle();

    if (!profile || error) {
      currentUserIdRef.current = null;
    } else {
      currentUserIdRef.current = user.id;
      setUserProfile({
        id: user.id,
        email: user.email,
        display_name: profile?.display_name || null,
        avatar_url: profile?.avatar_url || null,
      });

      setUserLoading(false);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <UserContext.Provider
      value={{ userProfile, userLoading, refreshUser: fetchUser }}
    >
      {children}
    </UserContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined)
    throw new Error("useUser must be used within a UserProvider");
  return context;
};
