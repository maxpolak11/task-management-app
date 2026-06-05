import { useEffect, useState } from "react";

import { api } from "../services/supabaseService";
import type { Workspace } from "../types";

export function useWorkspaces(userId: string | null) {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);

  // LOAD
  const loadWorkspaces = async (userId: string) => {
    if (!userId) return;

    const { data, error } = await api.getWorkspaces(userId);
    if (error) console.log(error);
    setWorkspaces(data ?? []);
    console.log(data);
    return data ?? [];
  };

  // ADD
  const addWorkspace = async (data: Partial<Workspace>) => {
    const { data: newWs, error } = await api.addWorkspace(data);

    if (error || !newWs) return null;

    setWorkspaces((prev) => [...prev, newWs]);
    return newWs;
  };

  // UPDATE
  const updateWorkspace = async (id: string, data: Partial<Workspace>) => {
    const { data: updated, error } = await api.updateWorkspace(id, data);

    if (!error && updated) {
      setWorkspaces((prev) => prev.map((w) => (w.id === id ? updated : w)));
    }
  };

  // DELETE
  const deleteWorkspace = async (id: string) => {
    const { error } = await api.deleteWorkspace(id);

    if (!error) {
      setWorkspaces((prev) => prev.filter((w) => w.id !== id));
    }
  };

  // LOAD ON USER CHANGE
  useEffect(() => {
    if (!userId) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadWorkspaces(userId as string);
  }, [userId]);

  return {
    workspaces,
    setWorkspaces,
    addWorkspace,
    updateWorkspace,
    deleteWorkspace,
  };
}
