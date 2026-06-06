import { useQueryClient } from "@tanstack/react-query";

import { useUIStore } from "../../store/useUIStore";
import type { Task } from "../../types";
import { useRealtimeSync } from "./useRealtimeSync";

export function useTasksRealtime() {
  const queryClient = useQueryClient();
  const activeWorkspaceId = useUIStore((state) => state.activeWorkspaceId);
  const activeProjectId = useUIStore((state) => state.activeProjectId);

  useRealtimeSync("tasks", (payload) => {
    if (!activeWorkspaceId || !activeProjectId) return;

    const queryKey = ["tasks", activeWorkspaceId, activeProjectId];

    switch (payload.eventType) {
      case "INSERT": {
        const newTask = payload.new as unknown as Task;

        queryClient.setQueryData<Task[]>(queryKey, (old = []) => {
          if (old.find((t) => t.id === newTask.id)) return old;
          return [newTask, ...old];
        });

        break;
      }

      case "UPDATE": {
        const updatedTask = payload.new as unknown as Task;

        queryClient.setQueryData<Task[]>(queryKey, (old = []) =>
          old.map((t) => (t.id === updatedTask.id ? updatedTask : t)),
        );

        break;
      }

      case "DELETE": {
        const deletedTask = payload.old as unknown as Task;

        queryClient.setQueryData<Task[]>(queryKey, (old = []) =>
          old.filter((t) => t.id !== deletedTask.id),
        );

        break;
      }
    }
  });
}
