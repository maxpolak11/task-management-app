import type { PropsWithChildren } from "react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { useAuth } from "../context/AuthContext";
import { useProjectsRealtime } from "../hooks/realtime/useProjectsRealtime";
import { useTasksRealtime } from "../hooks/realtime/useTasksRealtime.ts";
import { useWorkspacesRealtime } from "../hooks/realtime/useWorkspacesRealtime.ts";
import { useMemberships } from "../hooks/useMemberships.ts";
import { useProjects } from "../hooks/useProjects.ts";
import { useTasks } from "../hooks/useTasks.ts";
import { useWorkspaces } from "../hooks/useWorkspaces.ts";
import {
  type Membership,
  type Project,
  type Task,
  type Workspace,
} from "../types.ts";

// Task Modal Context - to open task modal everywhere in app
export interface openTaskModalContext {
  openTaskModal: (task?: Task) => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLocalStorageState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const saved = localStorage.getItem(key);

    if (!saved || saved === "undefined" || saved === "null") {
      return initialValue;
    }

    try {
      return JSON.parse(saved);
    } catch (e) {
      console.warn("Invalid localStorage value for key:", key);
      console.log(e);
      localStorage.removeItem(key);
      return initialValue;
    }
  });

  useEffect(() => {
    if (value === null || value === undefined) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(value));
    }
  }, [key, value]);

  return [value, setValue] as const;
}

// Context to use everywhere in app using example: const { tasks } = useApp()
type AppDataContextType = {
  workspaces: Workspace[];
  projects: Project[];
  tasks: Task[];

  appDataLoading: boolean;

  activeProjectId: string | null;
  setActiveProjectId: (id: string | null) => void;

  activeWorkspaceId: string | null;
  setActiveWorkspaceId: (id: string | null) => void;

  memberships: Membership[];
  invitationsToMe: Membership[];
  invitationsFromMe: Membership[];

  addTask: (data: Partial<Task>) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  updateTask: (id: number, data: Partial<Task>) => Promise<void>;

  addWorkspace: (data: Partial<Workspace>) => Promise<void>;
  updateWorkspace: (id: string, data: Partial<Workspace>) => Promise<void>;
  deleteWorkspace: (id: string) => Promise<void>;

  addProject: (data: Partial<Project>) => Promise<void>;
  updateProject: (id: string, data: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
};

const AppDataContext = createContext<AppDataContextType | null>(null);

// provider
export const AppDataProvider = ({ children }: PropsWithChildren) => {
  const { user } = useAuth();
  const [appDataLoading, setAppDataLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);

  // activeProjectId/activeWorkspaceId is state, returns localStorage
  const [activeProjectId, setActiveProjectId] = useLocalStorageState<
    string | null
  >("activeProjectId", null);

  const [activeWorkspaceId, setActiveWorkspaceId] = useLocalStorageState<
    string | null
  >("activeWorkspaceId", null);

  const {
    workspaces,
    setWorkspaces,
    addWorkspace,
    updateWorkspace,
    deleteWorkspace,
  } = useWorkspaces(user?.id ?? null);

  const { memberships, invitationsToMe, invitationsFromMe } = useMemberships(
    activeWorkspaceId ?? null,
    user?.id ?? null,
  );

  const { projects, setProjects, addProject, updateProject, deleteProject } =
    useProjects(activeWorkspaceId ?? null);

  const { tasks, setTasks, addTask, updateTask, deleteTask } = useTasks(
    user?.id ?? null,
    activeWorkspaceId ?? null,
    activeProjectId ?? null,
  );

  // Realtime
  useTasksRealtime(setTasks);
  useProjectsRealtime(setProjects);
  useWorkspacesRealtime(setWorkspaces);

  // set workspaces
  useEffect(() => {
    if (!workspaces.length) return;

    if (!initialized) {
      setActiveWorkspaceId(workspaces[0].id);
      setInitialized(true);
      return;
    }

    if (
      !activeWorkspaceId ||
      !workspaces.some((w) => w.id === activeWorkspaceId)
    ) {
      setActiveWorkspaceId(workspaces[0].id);
    }
  }, [workspaces, activeWorkspaceId, initialized]);

  // set projects
  useEffect(() => {
    if (!projects.length) return;

    if (!activeProjectId || !projects.some((p) => p.id === activeProjectId)) {
      setActiveProjectId(projects[0].id);
    }
  }, [projects, activeProjectId]);

  // set loading false
  useEffect(() => {
    if (!user) return;

    const isReady = !!user && workspaces.length > 0;

    if (isReady) {
      setAppDataLoading(false);
    }
  }, [user, workspaces]);

  // adds stats to projects
  const projectsWithStats = useMemo(() => {
    return projects.map((project) => {
      const projectTasks = tasks.filter(
        (task) => task.project_id === project.id,
      );

      return {
        ...project,
        tasksCount: projectTasks.length,
        completedTasks: projectTasks.filter((task) => task.status === "done")
          .length,
      };
    });
  }, [projects, tasks]);

  return (
    <AppDataContext.Provider
      value={{
        workspaces,
        projects: projectsWithStats,
        memberships,
        invitationsToMe,
        invitationsFromMe,
        tasks,
        appDataLoading,
        activeProjectId,
        setActiveProjectId,
        activeWorkspaceId,
        setActiveWorkspaceId,
        addTask,
        deleteTask,
        updateTask,
        addWorkspace,
        updateWorkspace,
        deleteWorkspace,
        addProject,
        updateProject,
        deleteProject,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAppData = () => {
  const context = useContext(AppDataContext);

  if (!context) {
    throw new Error("useAppData must be used inside AppDataProvider");
  }

  return context;
};
