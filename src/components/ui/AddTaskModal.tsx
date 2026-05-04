import { useState } from "react";
import { useTasks } from "../../context/TaskContext";

type Props = {
  onClose: () => void;
};

function AddTaskModal({ onClose }: Props) {
  const [title, setTitle] = useState("");
  const { addTask } = useTasks();

  const handleSubmit = () => {
    if (!title) return;
    addTask(title);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-slate-800 p-6 rounded-2xl w-80">
        <h2 className="mb-4 font-bold">Add Task</h2>

        <input
          className="w-full p-2 mb-4 bg-slate-700 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Cancel</button>
          <button
            onClick={handleSubmit}
            className="bg-indigo-500 px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTaskModal;
