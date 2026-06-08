import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Task } from "../types";

export type UIState = {
  activeWorkspaceId: string | null;
  activeProjectId: string | null;

  taskModalOpen: boolean;
  taskToEdit: Task | null;

  openTaskModal: (task?: Task) => void;
  closeTaskModal: () => void;

  setActiveWorkspaceId: (id: string | null) => void;
  setActiveProjectId: (id: string | null) => void;

  resetUI: () => void;
};

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      activeWorkspaceId: null,
      activeProjectId: null,
      taskToEdit: null,
      taskModalOpen: false,
      taskModalTaskId: null,

      openTaskModal: (task) =>
        set({
          taskModalOpen: true,
          taskToEdit: task ?? null,
        }),

      closeTaskModal: () =>
        set({
          taskModalOpen: false,
          taskToEdit: null,
        }),

      setActiveWorkspaceId: (id) => set({ activeWorkspaceId: id }),

      setActiveProjectId: (id) => set({ activeProjectId: id }),

      resetUI: () =>
        set({
          activeWorkspaceId: null,
          activeProjectId: null,
          taskModalOpen: false,
          taskToEdit: null,
        }),
    }),
    {
      name: "ui-store",
    },
  ),
);
