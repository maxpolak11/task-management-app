import { useEffect, useState } from "react";

import { api } from "../services/supabaseService";
import type { Task } from "../types";

export function useTasks(
  userId: string | null,
  workspaceId: string | null,
  projectId: string | null,
) {
  const [tasks, setTasks] = useState<Task[]>([]);

  // LOAD
  const loadTasks = async (
    userId: string,
    workspaceId: string,
    projectId: string,
  ) => {
    if (!userId || !workspaceId || !projectId) return;

    const { data } = await api.getTasks(userId, workspaceId, projectId);
    setTasks(data ?? []);
    return data ?? [];
  };

  // ADD
  const addTask = async (taskData: Partial<Task>) => {
    if (!userId) return;

    const { data, error } = await api.addTask({
      ...taskData,
      user_id: userId,
    });
    if (!error && data) {
      setTasks((prev) => [data, ...prev]);
    }
  };

  // UPDATE
  const updateTask = async (id: number, data: Partial<Task>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));

    const { error } = await api.updateTask(id, data);

    if (error) {
      console.log(error);
    }
  };

  // DELETE
  const deleteTask = async (id: number) => {
    const prev = tasks;

    setTasks((t) => t.filter((task) => task.id !== id));

    const { error } = await api.deleteTask(id);

    if (error) {
      setTasks(prev); // rollback
    }
  };

  // refetch tasks if projects / workspaces change
  useEffect(() => {
    if (!userId || !workspaceId || !projectId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTasks([]);
      return;
    }

    loadTasks(userId, workspaceId, projectId);
  }, [userId, workspaceId, projectId]);

  return {
    tasks,
    setTasks,
    addTask,
    updateTask,
    deleteTask,
  };
}
