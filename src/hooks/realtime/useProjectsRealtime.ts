import type { Project } from "../../types";
import { useRealtimeSync } from "./useRealtimeSync";

export function useProjectsRealtime(
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>,
) {
  useRealtimeSync<Project>("projects", (payload) => {
    switch (payload.eventType) {
      case "INSERT":
        if (payload.new) {
          const newProject = payload.new as unknown as Project;
          setProjects((prev) => [...prev, newProject]);
        }
        break;

      case "UPDATE":
        if (payload.new) {
          const updatedProject = payload.new as unknown as Project;
          setProjects((prev) =>
            prev.map((w) => (w.id === updatedProject.id ? updatedProject : w)),
          );
        }
        break;

      case "DELETE":
        if (payload.old) {
          setProjects((prev) => prev.filter((w) => w.id !== payload.old.id));
        }
        break;
    }
  });
}
