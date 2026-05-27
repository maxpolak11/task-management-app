import { useAppData } from "../../context/AppDataProvider";
import { useUser } from "../../context/UserContext";
import { type Task } from "../../types.ts";
import Button from "../Button";

type Props = {
  modal: string | null;
  onClose: () => void;
  taskToEdit?: Task | null;
};

function TaskModal({ modal, onClose, taskToEdit }: Props) {
  const {
    addTask,
    updateTask,
    deleteTask,
    activeProjectId,
    activeWorkspaceId,
  } = useAppData();
  const { userProfile } = useUser();

  if (modal !== "task") return null;

  const isEdit = !!taskToEdit;

  const formData: Partial<Task> = {
    title: "",
    description: "",
    status: "todo",
    assignee: "",
    workspace_id: activeWorkspaceId || "",
    project_id: activeProjectId || "",
    priority: "Medium",
    due_date: new Date().toISOString().split("T")[0],
  };

  if (isEdit) {
    formData.title = taskToEdit.title;
    formData.description = taskToEdit.description || "";
    formData.status = taskToEdit.status;
    formData.priority = taskToEdit.priority || "Medium";
    formData.due_date =
      taskToEdit.due_date || new Date().toISOString().split("T")[0];
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const SubmittedData = new FormData(e.target);
    const newFormData: Partial<Task> = {
      title: SubmittedData.get("title") as string,
      description: SubmittedData.get("description") as string,
      priority: SubmittedData.get("priority") as string,
      due_date: SubmittedData.get("due_date") as string,
      assignee: SubmittedData.get("assignee") as string,
      status: SubmittedData.get("status") as
        | "todo"
        | "inprogress"
        | "done"
        | "review",
      workspace_id: activeWorkspaceId || "",
      project_id: activeProjectId || "",
    };

    if (!newFormData.title) return;

    if (isEdit) {
      updateTask(taskToEdit.id, newFormData);
    } else {
      addTask(newFormData);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-4 text-left cursor-pointer bg-bg/70 dark:bg-dark-bg/70"
      onClick={onClose}
    >
      <div
        className="border w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl cursor-default bg-bg dark:bg-dark-surface border-border dark:border-dark-border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 pb-2">
          <h2>{isEdit ? "Edit Task" : "Create New Task"}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 transition-colors text-2xl rounded-full text-muted dark:text-dark-muted hover:text-text dark:hover:text-dark-text hover:bg-surface dark:hover:bg-dark-bg"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Title */}
          <div className="space-y-2">
            <label className="text-sm pl-1 mb-1 block">Title</label>
            <input
              name="title"
              required
              className="input"
              defaultValue={formData.title}
              placeholder="Enter task title"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm pl-1 mb-1 block">Description</label>
            <textarea
              name="description"
              rows={3}
              className="input resize-none"
              placeholder="Enter task description"
              defaultValue={formData.description}
            />
          </div>

          {/* Priority & Due Date Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm pl-1 mb-1 block">Priority</label>
              <select
                name="priority"
                className="input appearance-none cursor-pointer"
                defaultValue={formData.priority}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm ml-1">Due Date</label>
              <input
                name="due_date"
                type="date"
                className="input scheme-dark cursor-pointer"
                defaultValue={
                  formData.due_date
                    ? new Date(formData.due_date).toISOString().split("T")[0]
                    : new Date().toISOString().split("T")[0]
                }
              />
            </div>
          </div>

          {/* Assignee  + Status Selection */}
          <div className="grid-cols-2 grid gap-4">
            {/* Assignee */}
            <div className="space-y-2">
              <label className="text-sm pl-1 mb-1 block">Assignee</label>
              <div className="relative">
                <select
                  name="assignee"
                  className="input appearance-none cursor-pointer pl-10"
                  defaultValue={formData.assignee}
                >
                  <option value={userProfile?.display_name?.toString()}>
                    {userProfile?.display_name}
                  </option>
                  <option value="Jane Smith">Jane Smith</option>
                </select>
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center text-[10px] text-black font-bold">
                  MP
                </div>
              </div>
            </div>

            {/* Status Selection */}
            <div className="space-y-2">
              <label className="text-sm pl-1 mb-1 block">Status</label>
              <div className="relative group">
                {/* Kolorowa kropka stanu (Dynamiczna) */}
                <div
                  className={`absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full z-10 
      ${
        formData.status === "todo"
          ? "bg-primary"
          : formData.status === "inprogress"
            ? "bg-blue"
            : formData.status === "review"
              ? "bg-yellow"
              : "bg-green"
      }`}
                />

                <select
                  name="status"
                  className="input pl-10 appearance-none cursor-pointer transition-all"
                  defaultValue={formData.status}
                >
                  <option value="todo" className="bg-primary/0">
                    To Do
                  </option>
                  <option value="inprogress" className="bg-blue/0">
                    In Progress
                  </option>
                  <option value="review" className="bg-yellow/0">
                    Review
                  </option>
                  <option value="done" className="bg-green/0">
                    Done
                  </option>
                </select>

                {/* Customowa strzałka */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors text-muted dark:text-dark-muted group-hover:text-text dark:group-hover:text-dark-text">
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
            {isEdit && (
              <Button
                variant="delete"
                small
                text="Delete"
                type="button"
                onClick={() => {
                  deleteTask(taskToEdit.id);
                  onClose();
                }}
              />
            )}
            <Button
              variant="secondary"
              small
              text="Cancel"
              type="button"
              onClick={onClose}
            />
            <Button
              variant="primary"
              small
              text={isEdit ? "Save Changes" : "Create Task"}
              type="submit"
              className="hover:shadow-none hover:opacity-90"
            />
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskModal;
