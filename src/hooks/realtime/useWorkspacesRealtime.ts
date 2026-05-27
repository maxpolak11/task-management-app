import type { Workspace } from "../../types";
import { useRealtimeSync } from "./useRealtimeSync";

export function useWorkspacesRealtime(
  setWorkspaces: React.Dispatch<React.SetStateAction<Workspace[]>>,
) {
  useRealtimeSync<Workspace>("workspaces", (payload) => {
    switch (payload.eventType) {
      case "INSERT":
        if (payload.new) {
          const newWorkspace = payload.new as unknown as Workspace;
          setWorkspaces((prev) => [...prev, newWorkspace]);
        }
        break;

      case "UPDATE":
        if (payload.new) {
          const updatedWorkspace = payload.new as unknown as Workspace;
          setWorkspaces((prev) =>
            prev.map((w) =>
              w.id === updatedWorkspace.id ? updatedWorkspace : w,
            ),
          );
        }
        break;

      case "DELETE":
        if (payload.old) {
          setWorkspaces((prev) => prev.filter((w) => w.id !== payload.old.id));
        }
        break;
    }
  });
}
