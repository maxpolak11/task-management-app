import { useState, useEffect } from "react";
import { useTasks } from "../../context/TaskContext";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  taskToEdit?: any; // Opcjonalny task do edycji
  workspaceId: any;
};

function TaskModal({ isOpen, onClose, taskToEdit, workspaceId }: Props) {
  if (!isOpen) return null;
  const isEdit = !!taskToEdit;
  const { addTask, updateTask } = useTasks(); // Załóżmy, że masz updateTask w Context

  // Stan pól formularza
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    due_date: "",
    assignee: "John Doe",
    status: "todo",
    workspace_id: workspaceId,
    project_id: "",
  });

  // Jeśli edytujemy, wypełnij formularz danymi taska
  useEffect(() => {
    if (taskToEdit) {
      setFormData({
        title: taskToEdit.title || "",
        description: taskToEdit.description || "",
        priority: taskToEdit.priority || "Medium",
        due_date: taskToEdit.due_date ? taskToEdit.due_date.split("T")[0] : "",
        assignee: taskToEdit.assignee || "John Doe",
        status: taskToEdit.status || "todo",
        workspace_id: "",
        project_id: "",
      });
    }
  }, [taskToEdit]);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.title) return;

    if (isEdit) {
      updateTask(taskToEdit.id, formData);
    } else {
      addTask(formData); // Upewnij się, że Twoje addTask w Context przyjmuje obiekt, nie tylko string
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 text-left">
      <div className="bg-[#0f172a] border border-slate-800 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center p-6 pb-2">
          <h2 className="text-xl font-semibold text-white">
            {isEdit ? "Edit Task" : "Create New Task"}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-white transition-colors text-2xl"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Title */}
          <div className="space-y-2">
            <label className="text-sm text-slate-400 ml-1">Title</label>
            <input
              required
              className="w-full bg-[#1e293b] border border-slate-700 text-white p-3 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-600"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Enter task title"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm text-slate-400 ml-1">Description</label>
            <textarea
              rows={3}
              className="w-full bg-[#1e293b] border border-slate-700 text-white p-3 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-600 resize-none"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Enter task description"
            />
          </div>

          {/* Priority & Due Date Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-slate-400 ml-1">Priority</label>
              <select
                className="w-full bg-[#1e293b] border border-slate-700 text-white p-3 rounded-xl focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer"
                value={formData.priority}
                onChange={(e) =>
                  setFormData({ ...formData, priority: e.target.value })
                }
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-400 ml-1">Due Date</label>
              <input
                type="date"
                className="w-full bg-[#1e293b] border border-slate-700 text-white p-3 rounded-xl focus:outline-none focus:border-indigo-500 scheme-dark cursor-pointer"
                value={formData.due_date}
                onChange={(e) =>
                  setFormData({ ...formData, due_date: e.target.value })
                }
              />
            </div>
          </div>

          {/* Assignee  + Status Selection */}
          <div className="grid-cols-2 grid gap-4">
            {/* Assignee */}
            <div className="space-y-2">
              <label className="text-sm text-slate-400 ml-1">Assignee</label>
              <div className="relative">
                <select
                  className="w-full bg-[#1e293b] border border-slate-700 text-white p-3 rounded-xl focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer pl-10"
                  value={formData.assignee}
                  onChange={(e) =>
                    setFormData({ ...formData, assignee: e.target.value })
                  }
                >
                  <option value="John Doe">John Doe</option>
                  <option value="Jane Smith">Jane Smith</option>
                </select>
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center text-[10px] text-black font-bold">
                  JD
                </div>
              </div>
            </div>
            {/* Status Selection */}
            <div className="space-y-2">
              <label className="text-sm text-slate-400 ml-1">Status</label>
              <div className="relative group">
                {/* Kolorowa kropka stanu (Dynamiczna) */}
                <div
                  className={`absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full z-10 
      ${
        formData.status === "todo"
          ? "bg-slate-400"
          : formData.status === "inprogress"
            ? "bg-blue-500"
            : formData.status === "review"
              ? "bg-yellow-500"
              : "bg-green-500"
      }`}
                />

                <select
                  className="w-full bg-[#1e293b] border border-slate-700 text-white p-3 pl-10 rounded-xl focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer transition-all"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                >
                  <option value="todo" className="bg-[#1e293b]">
                    To Do
                  </option>
                  <option value="inprogress" className="bg-[#1e293b]">
                    In Progress
                  </option>
                  <option value="review" className="bg-[#1e293b]">
                    Review
                  </option>
                  <option value="done" className="bg-[#1e293b]">
                    Done
                  </option>
                </select>

                {/* Customowa strzałka */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 group-hover:text-slate-300 transition-colors">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-all shadow-lg shadow-indigo-500/20"
            >
              {isEdit ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskModal;
