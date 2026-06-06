import { useQueryClient } from "@tanstack/react-query";

import { useUIStore } from "../../store/useUIStore";
import type { Project } from "../../types";
import { useRealtimeSync } from "./useRealtimeSync";

export function useProjectsRealtime() {
  const queryClient = useQueryClient();
  const activeWorkspaceId = useUIStore((state) => state.activeWorkspaceId);

  useRealtimeSync<Project>("projects", (payload) => {
    if (!activeWorkspaceId) return;

    const queryKey = ["projects", activeWorkspaceId];

    switch (payload.eventType) {
      case "INSERT": {
        const newProject = payload.new as Project;

        queryClient.setQueryData<Project[]>(queryKey, (old = []) => {
          return old.some((p) => p.id === newProject.id)
            ? old
            : [...old, newProject];
        });

        break;
      }

      case "UPDATE": {
        const updatedProject = payload.new as Project;

        queryClient.setQueryData<Project[]>(queryKey, (old = []) => {
          return old.map((p) =>
            p.id === updatedProject.id ? updatedProject : p,
          );
        });

        break;
      }

      case "DELETE": {
        const deletedProject = payload.old as Project;

        queryClient.setQueryData<Project[]>(queryKey, (old = []) => {
          return old.filter((p) => p.id !== deletedProject.id);
        });

        break;
      }
    }
  });
}
