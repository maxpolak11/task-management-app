import { useQueryClient } from "@tanstack/react-query";

import type { Workspace } from "../../types";
import { useRealtimeSync } from "./useRealtimeSync";

export function useWorkspacesRealtime() {
  const queryClient = useQueryClient();

  useRealtimeSync<Workspace>("workspaces", () => {
    queryClient.invalidateQueries({
      queryKey: ["workspaces"],
    });
  });
}
