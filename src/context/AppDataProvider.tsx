import type { PropsWithChildren } from "react";

import { useProjectsRealtime } from "../hooks/realtime/useProjectsRealtime";
import { useTasksRealtime } from "../hooks/realtime/useTasksRealtime";
import { useWorkspacesRealtime } from "../hooks/realtime/useWorkspacesRealtime";
import { useSelectionSync } from "../hooks/sync/useSelectionSync";

export const AppDataProvider = ({ children }: PropsWithChildren) => {
  // =========================
  // REALTIME SYNC
  // =========================
  useWorkspacesRealtime();
  useProjectsRealtime();
  useTasksRealtime();

  // =========================
  // UI SELECTION SYNC
  // =========================
  useSelectionSync();

  // =========================
  // RENDER CHILDREN ONLY
  // =========================
  return children;
};
