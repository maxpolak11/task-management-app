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
    const formatted =
      data?.map((m) => ({
        role: m.role,
        ...m.profile?.[0],
      })) ?? [];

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
