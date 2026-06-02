import { useEffect, useState } from "react";

import { api } from "../services/supabaseService";
import { type Membership } from "../types";

export function useMemberships(workspaceId: string | null) {
  const [memberships, setMemberships] = useState<Membership[]>([]);

  // LOAD
  const loadMemberships = async (workspaceId: string) => {
    if (!workspaceId) return;

    const { data, error } = await api.getMemberships(workspaceId);

    console.log("MEMBERSHIPS RAW", { data, error, workspaceId });
    if (error) console.log("loadMemberships error:", error);

    const formatted =
      data?.map((m) => {
        const profile = Array.isArray(m.profile) ? m.profile[0] : m.profile;

        return {
          role: m.role,
          user_id: profile.user_id,
          email: profile.email,
          display_name: profile.display_name,
          avatar_url: profile.avatar_url,
        };
      }) ?? [];

    setMemberships(formatted);
    console.log("MEMBERSHIPS", formatted);
    return data ?? [];
  };

  // ADD

  // UPDATE

  // DELETE

  // load on workspaceId change
  useEffect(() => {
    if (!workspaceId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMemberships([]);
      return;
    }

    loadMemberships(workspaceId);
  }, [workspaceId]);

  return {
    memberships,
    setMemberships,
    //addWorkspace,
    //updateWorkspace,
    //deleteWorkspace,
  };
}
