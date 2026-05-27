import type { Task } from "../../types";
import { useRealtimeSync } from "./useRealtimeSync";

export function useTasksRealtime(
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>,
) {
  useRealtimeSync("tasks", (payload) => {
    switch (payload.eventType) {
      case "INSERT":
        if (payload.new) {
          const newTask = payload.new as unknown as Task;
          setTasks((prev) => {
            // Sprawdzamy, czy zadanie już istnieje (po ID)
            if (prev.find((t) => t.id === newTask.id)) return prev;
            return [newTask, ...prev];
          });
        }
        break;

      case "UPDATE":
        if (payload.new) {
          const updatedTask = payload.new as unknown as Task;
          setTasks((prev) =>
            prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)),
          );
        }
        break;

      case "DELETE":
        // przy DELETE interesuje nas payload.old
        if (payload.old) {
          setTasks((prev) => prev.filter((t) => t.id !== payload.old.id));
        }
        break;
    }
  });
}
