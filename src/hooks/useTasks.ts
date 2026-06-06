import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuth } from "../context/AuthContext";
import { api } from "../services/supabaseService";
import { useUIStore } from "../store/useUIStore";
import type { Task } from "../types";

export function useTasks() {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const queryClient = useQueryClient();
  const activeWorkspaceId = useUIStore((state) => state.activeWorkspaceId);
  const activeProjectId = useUIStore((state) => state.activeProjectId);

  const { data: tasks = [] } = useQuery({
    queryKey: ["tasks", activeWorkspaceId, activeProjectId],
    queryFn: async () => {
      if (!userId || !activeWorkspaceId || !activeProjectId) return [];

      const { data } = await api.getTasks(
        userId,
        activeWorkspaceId,
        activeProjectId,
      );
      return data ?? [];
    },
    enabled: !!userId && !!activeWorkspaceId && !!activeProjectId,
  });

  // ADD
  const addTask = async (taskData: Partial<Task>) => {
    if (!userId) return;

    const { data, error } = await api.addTask({
      ...taskData,
      user_id: userId,
    });
    if (!error && data) {
      queryClient.setQueryData(
        ["tasks", activeWorkspaceId, activeProjectId],
        (old: Task[] = []) => [data, ...old],
      );
    }
  };

  // UPDATE
  const updateTask = async (id: number, data: Partial<Task>) => {
    queryClient.setQueryData(
      ["tasks", activeWorkspaceId, activeProjectId],
      (old: Task[] = []) =>
        old.map((t) => (t.id === id ? { ...t, ...data } : t)),
    );

    const { error } = await api.updateTask(id, data);

    if (error) {
      console.log(error);
    }
  };

  // DELETE
  const deleteTask = async (id: number) => {
    const previous = queryClient.getQueryData<Task[]>([
      "tasks",
      activeWorkspaceId,
      activeProjectId,
    ]);

    queryClient.setQueryData(
      ["tasks", activeWorkspaceId, activeProjectId],
      (old: Task[] = []) => old.filter((task) => task.id !== id),
    );

    const { error } = await api.deleteTask(id);

    if (error) {
      queryClient.setQueryData(
        ["tasks", activeWorkspaceId, activeProjectId],
        previous,
      );
    }
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
  };
}
