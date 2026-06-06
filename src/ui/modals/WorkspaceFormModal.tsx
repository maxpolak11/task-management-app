import { type ModalState } from "../../App.tsx";
import { useAuth } from "../../context/AuthContext";
import { useWorkspaces } from "../../hooks/useWorkspaces.ts";
import { type Workspace } from "../../types.ts";
import Button from "../Button";
import { ModalWrapper } from "./ModalWrapper.tsx";

type Props = {
  modal: ModalState;
  onClose: () => void;
  workspaceToEdit?: Workspace | null;
};

export default function WorkspaceFormModal({
  modal,
  onClose,
  workspaceToEdit,
}: Props) {
  const { addWorkspace, updateWorkspace, deleteWorkspace, workspaces } =
    useWorkspaces();
  const { user } = useAuth();

  if (modal.type !== "workspace-form") return null;

  const isEdit = !!workspaceToEdit;

  const workspaceFormData: Partial<Workspace> = {
    name: "",
    type: "",
  };

  if (isEdit) {
    workspaceFormData.name = workspaceToEdit.name;
    workspaceFormData.type = workspaceToEdit.type;
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const SubmittedData = new FormData(e.target);
    const newFormData: Partial<Workspace> = {
      name: SubmittedData.get("name") as string,
      type: SubmittedData.get("type") as string,
      owner_id: user?.id,
    };

    if (!newFormData.name) return;

    if (isEdit) {
      updateWorkspace({ id: workspaceToEdit.id, data: newFormData });
    } else {
      addWorkspace(newFormData);
    }
    onClose();
  };

  const handleDelete = (id: string) => {
    if (workspaces.length <= 1) {
      alert(
        "You need at least 1 workspace to use the app. Please create a new workspace before deleting this one.",
      );
      return;
    }
    if (confirm("Czy na pewno chcesz usunąć ten obszar?")) {
      deleteWorkspace(id);
    }
  };

  return (
    <ModalWrapper
      modal={modal}
      type="workspace-form"
      onClose={onClose}
      header={isEdit ? "Edit Workspace" : "Create New Workspace"}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <div className="space-y-2">
          <label className="text-sm pl-1 mb-1 block">Title</label>
          <input
            name="name"
            required
            className="input"
            defaultValue={workspaceFormData.name}
            placeholder="Enter workspace title"
          />
        </div>

        {/* Type */}
        <div className="space-y-2">
          <label className="text-sm pl-1 mb-1 block">Type</label>
          <select
            name="type"
            className="input appearance-none cursor-pointer"
            defaultValue={workspaceFormData.type}
          >
            <option value="Personal">Personal</option>
            <option value="Public">Public</option>
          </select>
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
                handleDelete(workspaceToEdit.id);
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
            text={isEdit ? "Save Changes" : "Create Workspace"}
            type="submit"
            className="hover:shadow-none hover:opacity-90"
          />
        </div>
      </form>
    </ModalWrapper>
  );
}
