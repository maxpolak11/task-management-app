import { useAppData } from "../../context/AppDataProvider";
import { useAuth } from "../../context/AuthContext";
import { type Project } from "../../types.ts";
import Button from "../Button";

type Props = {
  modal: string | null;
  onClose: () => void;
  projectToEdit?: Project | null;
};

export default function ProjectFormModal({
  modal,
  onClose,
  projectToEdit,
}: Props) {
  const {
    addProject,
    updateProject,
    deleteProject,
    activeWorkspaceId,
    projects,
  } = useAppData();
  const { user } = useAuth();

  if (modal !== "project-form") return null;

  const isEdit = !!projectToEdit;

  const projectFormData: Partial<Project> = {
    name: "",
    description: "",
  };

  if (isEdit) {
    projectFormData.name = projectToEdit.name;
    projectFormData.description = projectToEdit.description;
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const SubmittedData = new FormData(e.target);
    const newFormData: Partial<Project> = {
      name: SubmittedData.get("name") as string,
      description: SubmittedData.get("description") as string,
      workspace_id: activeWorkspaceId || "",
      owner_id: user?.id,
    };

    if (!newFormData.name) return;

    if (isEdit) {
      updateProject(projectToEdit.id, newFormData);
    } else {
      addProject(newFormData);
    }
    onClose();
  };

  const handleDelete = (id: string) => {
    if (projects.length <= 1) {
      alert(
        "You need at least 1 project to use the app. Please create a new project before deleting this one.",
      );
      return;
    }
    if (confirm("Czy na pewno chcesz usunąć ten obszar?")) {
      deleteProject(id);
    }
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
          <h2>{isEdit ? "Edit Project" : "Create New Project"}</h2>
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
              name="name"
              required
              className="input"
              defaultValue={projectFormData.name}
              placeholder="Enter workspace title"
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
              defaultValue={projectFormData.description}
            />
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
                  handleDelete(projectToEdit.id);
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
              text={isEdit ? "Save Changes" : "Create Project"}
              type="submit"
              className="hover:shadow-none hover:opacity-90"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
