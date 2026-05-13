import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "./AuthContext"; // Importuj hooka od logowania

type TaskContextType = {
  tasks: any[];
  loading: boolean;
  addTask: (data: TaskFormData) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  updateTask: (id: string, data: TaskFormData) => Promise<void>;
};
// Definicja typu dla danych z formularza
interface TaskFormData {
  title: string;
  description: string;
  priority: string;
  due_date: string;
  assignee: string;
  workspace_id: string;
  project_id: string;
}
export interface Task {
  id: number;
  title: string;
  description?: string; // "?" oznacza, że pole jest opcjonalne
  status: "todo" | "in_progress" | "done" | "review";
  workspace_id: string; // To ID, o którym rozmawialiśmy!
  project_id: string;
  created_at: string;
}

const TaskContext = createContext<TaskContextType | null>(null);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth(); // Pobierz informację o zalogowanym użytkowniku
  const [activeWorkspace] = useState();

  // Funkcja pobierania
  async function fetchTasks() {
    if (!user) {
      setTasks([]); // Jeśli nie ma usera, wyczyść listę
      return;
    }

    setLoading(true);
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setTasks(data);
    setLoading(false);
  }

  // POBIERANIE DANYCH PRZY STARCIE
  useEffect(() => {
    fetchTasks();
  }, [user]); // <--- Dodajemy 'user' do tablicy zależności

  // DODAWANIE DO BAZY
  const addTask = async (taskData: TaskFormData) => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase.from("tasks").insert([
      {
        ...taskData,
        user_id: user.id,
        workspace_id: activeWorkspace,
        project_id: activeWorkspace,
      },
    ]);

    if (!error)
      fetchTasks(); // Odśwież listę
    else {
      console.error(
        "Szczegóły błędu Supabase:",
        error.message,
        error.details,
        error.hint,
      );
      return;
    }
  };
  // USUWANIE Z BAZY
  const deleteTask = async (id: number) => {
    const { error } = await supabase.from("tasks").delete().eq("id", id);

    if (!error) {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    }
  };

  // AKTUALIZACJA (np. zmiana statusu)
  const updateTask = async (id: string, taskData: TaskFormData) => {
    const { error } = await supabase
      .from("tasks")
      .update(taskData)
      .eq("id", id);

    if (!error) fetchTasks(); // Odśwież listę
  };

  return (
    <TaskContext.Provider
      value={{ tasks, loading, addTask, deleteTask, updateTask }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used inside TaskProvider");
  return context;
};
