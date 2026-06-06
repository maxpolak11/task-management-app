import { useEffect } from "react";

import { useAuth } from "../../context/AuthContext";
import { useUIStore } from "../../store/useUIStore";
import { useProjects } from "../useProjects";
import { useWorkspaces } from "../useWorkspaces";

export function useSelectionSync() {
  const { user } = useAuth();
  const userId = user?.id ?? null;

  const setActiveWorkspaceId = useUIStore((s) => s.setActiveWorkspaceId);

  const setActiveProjectId = useUIStore((s) => s.setActiveProjectId);

  const { workspaces } = useWorkspaces();
  const { projects } = useProjects();

  // INIT SELECTION AFTER LOGIN
  useEffect(() => {
    if (!userId) return;
    if (!workspaces || workspaces.length === 0) return;

    const saved = localStorage.getItem("activeWorkspaceId");

    const exists = saved && workspaces.some((w) => w.id === saved);

    const nextWorkspace = exists ? saved! : workspaces[0].id;

    setActiveWorkspaceId(nextWorkspace);

    localStorage.setItem("activeWorkspaceId", nextWorkspace);
  }, [userId, workspaces, setActiveWorkspaceId]);

  useEffect(() => {
    if (!userId) return;
    if (!projects || projects.length === 0) return;

    const first = projects[0].id;

    setActiveProjectId(first);
  }, [userId, projects, setActiveProjectId]);
}
