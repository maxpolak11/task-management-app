import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuth } from "../context/AuthContext";
import { api } from "../services/supabaseService";
import type { Workspace } from "../types";

type UpdateWorkspaceArgs = {
  id: string;
  data: Partial<Workspace>;
};

export function useWorkspaces() {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const queryClient = useQueryClient();

  const queryKey = ["workspaces", userId] as const;

  // =========================
  // QUERY
  // =========================
  const workspacesQuery = useQuery({
    queryKey,
    queryFn: async () => {
      if (!userId) return [];

      const { data, error } = await api.getWorkspaces(userId);

      if (error) throw error;
      return data ?? [];
    },
    enabled: !!userId,
  });

  // =========================
  // ADD WORKSPACE
  // =========================
  const addWorkspaceMutation = useMutation({
    mutationFn: async (data: Partial<Workspace>) => {
      const { data: created, error } = await api.addWorkspace(data);

      if (error || !created) throw error;

      return created;
    },

    onMutate: async (newWorkspace) => {
      await queryClient.cancelQueries({ queryKey });

      const previous = queryClient.getQueryData<Workspace[]>(queryKey);

      const tempId = crypto.randomUUID();

      const tempWorkspace = {
        id: tempId,
        ...(newWorkspace as Partial<Workspace>),
      } as Workspace;

      queryClient.setQueryData<Workspace[]>(queryKey, (old = []) => [
        ...old,
        tempWorkspace,
      ]);

      return { previous, tempId };
    },

    onError: (_err, _vars, context) => {
      queryClient.setQueryData(queryKey, context?.previous);
    },

    onSuccess: (created, _vars, context) => {
      queryClient.setQueryData<Workspace[]>(queryKey, (old = []) =>
        old.map((w) => (w.id === context?.tempId ? created : w)),
      );
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  // =========================
  // UPDATE WORKSPACE
  // =========================
  const updateWorkspaceMutation = useMutation({
    mutationFn: async ({ id, data }: UpdateWorkspaceArgs) => {
      const { data: updated, error } = await api.updateWorkspace(id, data);

      if (error || !updated) throw error;

      return updated;
    },

    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey });

      const previous = queryClient.getQueryData<Workspace[]>(queryKey);

      queryClient.setQueryData<Workspace[]>(queryKey, (old = []) =>
        old.map((w) => (w.id === id ? { ...w, ...data } : w)),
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
  // DELETE WORKSPACE
  // =========================
  const deleteWorkspaceMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await api.deleteWorkspace(id);

      if (error) throw error;

      return id;
    },

    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey });

      const previous = queryClient.getQueryData<Workspace[]>(queryKey);

      queryClient.setQueryData<Workspace[]>(queryKey, (old = []) =>
        old.filter((w) => w.id !== id),
      );

      return { previous };
    },

    onError: (_err, _id, context) => {
      queryClient.setQueryData(queryKey, context?.previous);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  // =========================
  // WRAPPERS
  // =========================
  const updateWorkspace = (args: UpdateWorkspaceArgs) =>
    updateWorkspaceMutation.mutateAsync(args);

  const deleteWorkspace = async (id: string): Promise<void> => {
    await deleteWorkspaceMutation.mutateAsync(id);
  };

  // =========================
  // RETURN
  // =========================
  return {
    workspaces: workspacesQuery.data ?? [],
    isLoading: workspacesQuery.isLoading,

    addWorkspace: addWorkspaceMutation.mutateAsync,
    updateWorkspace,
    deleteWorkspace,
  };
}
