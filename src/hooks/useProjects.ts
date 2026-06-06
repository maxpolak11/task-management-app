import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api } from "../services/supabaseService";
import { useUIStore } from "../store/useUIStore";
import type { Project } from "../types";

type UpdateProjectArgs = {
  id: string;
  data: Partial<Project>;
};

export function useProjects() {
  const queryClient = useQueryClient();
  const activeWorkspaceId = useUIStore((state) => state.activeWorkspaceId);

  const queryKey = ["projects", activeWorkspaceId] as const;

  // =========================
  // QUERY
  // =========================
  const projectsQuery = useQuery({
    queryKey,
    queryFn: async () => {
      if (!activeWorkspaceId) return [];

      const { data, error } = await api.getProjects(activeWorkspaceId);

      if (error) throw error;
      return data ?? [];
    },
    enabled: !!activeWorkspaceId,
  });

  // =========================
  // ADD PROJECT
  // =========================
  const addProjectMutation = useMutation({
    mutationFn: async (data: Partial<Project>) => {
      const { data: created, error } = await api.addProject(data);
      if (error || !created) throw error;
      return created;
    },

    onMutate: async (newProject) => {
      await queryClient.cancelQueries({ queryKey });

      const previous = queryClient.getQueryData<Project[]>(queryKey);

      const tempId = crypto.randomUUID();

      const tempProject = {
        id: tempId,
        workspace_id: activeWorkspaceId,
        ...(newProject as Partial<Project>),
      } as Project;

      queryClient.setQueryData<Project[]>(queryKey, (old = []) => [
        ...old,
        tempProject,
      ]);

      return { previous, tempId };
    },

    onError: (_err, _newProject, context) => {
      queryClient.setQueryData(queryKey, context?.previous);
    },

    onSuccess: (created, _vars, context) => {
      if (!created) return;

      queryClient.setQueryData<Project[]>(queryKey, (old = []) =>
        old.map((p) => (p.id === context?.tempId ? created : p)),
      );
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  // =========================
  // UPDATE PROJECT
  // =========================
  const updateProjectMutation = useMutation({
    mutationFn: async ({ id, data }: UpdateProjectArgs) => {
      const { data: updated, error } = await api.updateProject(id, data);
      if (error || !updated) throw error;
      return updated;
    },

    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey });

      const previous = queryClient.getQueryData<Project[]>(queryKey);

      queryClient.setQueryData<Project[]>(queryKey, (old = []) =>
        old.map((p) => (p.id === id ? { ...p, ...data } : p)),
      );

      return { previous };
    },

    onError: (_err, _vars, context) => {
      queryClient.setQueryData(queryKey, context?.previous);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  // =========================
  // DELETE PROJECT
  // =========================
  const deleteProjectMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await api.deleteProject(id);
      if (error) throw error;
      return id;
    },

    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey });

      const previous = queryClient.getQueryData<Project[]>(queryKey);

      queryClient.setQueryData<Project[]>(queryKey, (old = []) =>
        old.filter((p) => p.id !== id),
      );

      return { previous };
    },

    onError: (_err, _id, context) => {
      queryClient.setQueryData(queryKey, context?.previous);
    },

    onSettled: (_data, _error, deletedId) => {
      const projects = queryClient.getQueryData<Project[]>(queryKey) ?? [];

      const { activeProjectId, setActiveProjectId } = useUIStore.getState();

      if (activeProjectId === deletedId) {
        setActiveProjectId(projects[0]?.id ?? null);
      }

      queryClient.invalidateQueries({ queryKey });
    },
  });

  // =========================
  // WRAPPERS (API CLEAN)
  // =========================
  const updateProject = (args: UpdateProjectArgs) =>
    updateProjectMutation.mutateAsync(args);

  const deleteProject = async (id: string): Promise<void> => {
    await deleteProjectMutation.mutateAsync(id);
  };

  // =========================
  // RETURN
  // =========================
  return {
    projects: projectsQuery.data ?? [],
    isLoading: projectsQuery.isLoading,

    addProject: addProjectMutation.mutateAsync,
    updateProject,
    deleteProject,
  };
}
