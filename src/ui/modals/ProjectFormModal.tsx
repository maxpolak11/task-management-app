import { type ModalState } from "../../App";
import { useAuth } from "../../context/AuthContext.tsx";
import { useProjects } from "../../hooks/useProjects.ts";
import { useUIStore } from "../../store/useUIStore.ts";
import { type Project } from "../../types.ts";
import Button from "../Button";
import { ModalWrapper } from "./ModalWrapper.tsx";

type Props = {
  modal: ModalState;
  onClose: () => void;
  projectToEdit?: Project | null;
};

export default function ProjectFormModal({
  modal,
  onClose,
  projectToEdit,
}: Props) {
  const { addProject, updateProject, deleteProject, projects } = useProjects();
  const { user } = useAuth();
  const userId = user?.id;
  const activeWorkspaceId = useUIStore((state) => state.activeWorkspaceId);

  if (modal.type !== "project-form") return null;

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
      owner_id: userId || undefined,
    };

    if (!newFormData.name) return;

    if (isEdit) {
      updateProject({ id: projectToEdit.id, data: newFormData });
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
    <ModalWrapper
      modal={modal}
      type="project-form"
      onClose={onClose}
      header={isEdit ? "Edit Project" : "Create New Project"}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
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
              size="medium"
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
            size="medium"
            text="Cancel"
            type="button"
            onClick={onClose}
          />
          <Button
            variant="primary"
            size="medium"
            text={isEdit ? "Save Changes" : "Create Project"}
            type="submit"
            className="hover:shadow-none hover:opacity-90"
          />
        </div>
      </form>
    </ModalWrapper>
  );
}
