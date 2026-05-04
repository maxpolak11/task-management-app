import type { Task } from "../../data/mockData";
import { useTasks } from "../../context/TaskContext";

type Props = {
  task: Task;
};

function TaskRow({ task }: Props) {
  const { deleteTask, updateTask } = useTasks();

  const handleEdit = () => {
    const newTitle = prompt("Edit task", task.title);
    if (!newTitle) return;

    updateTask({ ...task, title: newTitle });
  };

  const statusColor =
    task.status === "done"
      ? "text-green-400"
      : task.status === "inprogress"
        ? "text-yellow-400"
        : "text-red-400";

  return (
    <div className="flex justify-between items-center p-4 bg-slate-800 rounded-xl">
      <span>{task.title}</span>
      <span className={statusColor}>{task.status}</span>
      <button onClick={() => deleteTask(task.id)} className="text-red-400">
        Delete
      </button>
      <button onClick={handleEdit} className="text-blue-400">
        Edit
      </button>
    </div>
  );
}

export default TaskRow;
