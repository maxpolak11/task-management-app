import { useEffect, useState } from "react";

import { api } from "../services/supabaseService";
import type { Project } from "../types";

export function useProjects(workspaceId: string | null) {
  const [projects, setProjects] = useState<Project[]>([]);

  // LOAD
  const loadProjects = async (workspaceId: string) => {
    if (!workspaceId) {
      return { projects: [] };
    }

    const { data } = await api.getProjects(workspaceId);
    setProjects(data ?? []);
  };

  // ADD
  const addProject = async (data: Partial<Project>) => {
    const { data: newProject, error } = await api.addProject(data);
    if (error || !newProject) return null;

    setProjects((prev) => [...prev, newProject]);
    return newProject;
  };

  // UPDATE
  const updateProject = async (id: string, data: Partial<Project>) => {
    const { data: updated, error } = await api.updateProject(id, data);

    if (!error && updated) {
      setProjects((prev) => prev.map((p) => (p.id === id ? updated : p)));
    }
  };

  // DELETE
  const deleteProject = async (id: string) => {
    const { error } = await api.deleteProject(id);

    if (!error) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
    }
  };

  // reload when workspace changes
  useEffect(() => {
    if (!workspaceId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProjects([]);
      return;
    }

    loadProjects(workspaceId);
  }, [workspaceId]);

  return {
    projects,
    setProjects,
    addProject,
    updateProject,
    deleteProject,
  };
}
