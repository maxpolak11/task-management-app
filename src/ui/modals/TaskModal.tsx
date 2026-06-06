import { useRef } from "react";

import { useUser } from "../../context/UserContext";
import { useTasks } from "../../hooks/useTasks.ts";
import { useUIStore } from "../../store/useUIStore.ts";
import { type Task } from "../../types.ts";
import Button from "../Button";
import { InputSelectArrow, InputSelectCalendar } from "../InputSelectArrow.tsx";
import { ModalWrapper } from "./ModalWrapper.tsx";

function TaskModal() {
  const { taskModalOpen, taskToEdit, closeTaskModal } = useUIStore();
  const { addTask, updateTask, deleteTask } = useTasks();
  const { userProfile } = useUser();
  const dateInputRef = useRef<HTMLInputElement>(null);
  const activeWorkspaceId = useUIStore((state) => state.activeWorkspaceId);
  const activeProjectId = useUIStore((state) => state.activeProjectId);

  if (!taskModalOpen) return null;

  const handleOpenPicker = () => {
    // Bezpieczne wywołanie showPicker (funkcja działa w nowoczesnych przeglądarkach)
    if (
      dateInputRef.current &&
      typeof dateInputRef.current.showPicker === "function"
    ) {
      dateInputRef.current.showPicker();
    }
  };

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
    closeTaskModal();
  };

  return (
    <ModalWrapper
      modal={{ type: "task" }}
      type="task"
      onClose={closeTaskModal}
      header={isEdit ? "Edit Task" : "Create New Task"}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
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
            <div className="relative">
              <select
                name="priority"
                className="input appearance-none cursor-pointer"
                defaultValue={formData.priority}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
              <InputSelectArrow />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block cursor-pointer" onClick={handleOpenPicker}>
              <span className="text-sm ml-1">Due Date</span>

              <div className="relative">
                <input
                  ref={dateInputRef}
                  name="due_date"
                  type="date"
                  className="input scheme-light dark:scheme-dark cursor-pointer w-full [&::-webkit-calendar-picker-indicator]:hidden "
                  defaultValue={
                    formData.due_date
                      ? new Date(formData.due_date).toISOString().split("T")[0]
                      : new Date().toISOString().split("T")[0]
                  }
                  // Kliknięcie w sam input też otworzy picker:
                  onClick={(e) => {
                    e.stopPropagation(); // Zapobiega podwójnemu wywołaniu z labela
                    handleOpenPicker();
                  }}
                />
                {/* Jeśli to jest dekoracyjna ikonka, daj jej pointer-events-none */}
                <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2">
                  <InputSelectCalendar />
                </div>
              </div>
            </label>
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
                  {userProfile?.display_name
                    ? userProfile.display_name.length > 12
                      ? userProfile?.display_name?.substring(0, 12) + "..."
                      : userProfile?.display_name
                    : "unassigned"}
                </option>
                <option value="Jane Smith">Jane Smith</option>
              </select>
              <InputSelectArrow />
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
              <InputSelectArrow />
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-3 pt-2">
          {isEdit && (
            <Button
              variant="delete"
              size="medium"
              text="Delete"
              type="button"
              onClick={() => {
                deleteTask(taskToEdit.id);
                closeTaskModal();
              }}
            />
          )}
          <Button
            variant="secondary"
            size="medium"
            text="Cancel"
            type="button"
            onClick={closeTaskModal}
          />
          <Button
            variant="primary"
            size="medium"
            text={isEdit ? "Save Changes" : "Create Task"}
            type="submit"
            className="hover:shadow-none hover:opacity-90"
          />
        </div>
      </form>
    </ModalWrapper>
  );
}

export default TaskModal;
