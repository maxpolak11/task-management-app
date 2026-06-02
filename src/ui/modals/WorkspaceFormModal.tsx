import { useAppData } from "../../context/AppDataProvider";
import { useAuth } from "../../context/AuthContext";
import { type Workspace } from "../../types.ts";
import Button from "../Button";

type Props = {
  modal: string | null;
  onClose: () => void;
  workspaceToEdit?: Workspace | null;
};

export default function WorkspaceFormModal({
  modal,
  onClose,
  workspaceToEdit,
}: Props) {
  const { addWorkspace, updateWorkspace, deleteWorkspace, workspaces } =
    useAppData();
  const { user } = useAuth();

  if (modal !== "workspace-form") return null;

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
      updateWorkspace(workspaceToEdit.id, newFormData);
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
          <h2>{isEdit ? "Edit Workspace" : "Create New Workspace"}</h2>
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
                small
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
              small
              text="Cancel"
              type="button"
              onClick={onClose}
            />
            <Button
              variant="primary"
              small
              text={isEdit ? "Save Changes" : "Create Workspace"}
              type="submit"
              className="hover:shadow-none hover:opacity-90"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
