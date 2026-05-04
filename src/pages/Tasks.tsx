import { useState } from "react";
import { tasks as mockTasks } from "../data/mockData";
import type { Task } from "../data/mockData";
import TaskRow from "../components/ui/TaskRow";
import { useTasks } from "../context/TaskContext";
import AddTaskModal from "../components/ui/AddTaskModal";

function Tasks() {
  const [filter, setFilter] = useState<"all" | "todo" | "inprogress" | "done">(
    "all",
  );

  const { tasks } = useTasks();
  const [isOpen, setIsOpen] = useState(false);

  const filteredTasks =
    filter === "all" ? mockTasks : mockTasks.filter((t) => t.status === filter);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">My Tasks</h2>

      {/* FILTER */}
      <div className="flex gap-4">
        {["all", "todo", "inprogress", "done"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`px-4 py-2 rounded-xl ${
              filter === f ? "bg-indigo-500" : "bg-slate-700"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* LIST */}
      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <TaskRow key={task.id} task={task} />
        ))}
      </div>
      <button
        onClick={() => setIsOpen(true)}
        className="bg-indigo-500 px-4 py-2 rounded"
      >
        + Add Task
      </button>
      {isOpen && <AddTaskModal onClose={() => setIsOpen(false)} />}
    </div>
  );
}

export default Tasks;
