import { type ModalState } from "../../App";
import { useUIStore } from "../../store/useUIStore";
import { type Project, type Workspace } from "../../types.ts";
import Button from "../Button";

type ModalButtonProps = {
  project?: Project | null;
  workspace?: Workspace | null;
  active?: boolean;
  setModal: React.Dispatch<React.SetStateAction<ModalState>>;
};
export default function ModalButton({
  project,
  workspace,
  active = false,
  setModal,
}: ModalButtonProps) {
  const activeStyles = active ? "border-primary dark:border-dark-primary" : "";
  const setActiveWorkspaceId = useUIStore(
    (state) => state.setActiveWorkspaceId,
  );

  const setActiveProjectId = useUIStore((state) => state.setActiveProjectId);

  return (
    <div className="flex items-center w-full gap-4">
      <button
        onClick={
          !active
            ? project
              ? () => setActiveProjectId(project.id)
              : () => {
                  setActiveWorkspaceId(workspace?.id || "");
                  setActiveProjectId(null);
                }
            : undefined
        }
        className={`flex grow items-center gap-4  p-3 card rounded-xl transition-all text-left bg-surface dark:bg-dark-surface hover:border-primary dark:hover:border-dark-primary ${activeStyles}`}
      >
        <div className="w-10 h-10 rounded-lg  flex items-center justify-center font-bold bg-primary dark:bg-dark-primary text-bg">
          {workspace
            ? workspace?.name.substring(0, 1)
            : project?.name.substring(0, 1)}
        </div>
        <div>
          <p className="font-medium">
            {workspace ? workspace?.name : project?.name}
          </p>
          {workspace && (
            <p className="text-xs font-normal text-wrap text-muted dark:text-dark-muted">
              {workspace?.type == "personal"
                ? "Your personal space"
                : "Your public space"}
            </p>
          )}
          {project?.description && (
            <p className="text-xs font-normal text-wrap text-muted dark:text-dark-muted">
              {project.description}
            </p>
          )}
        </div>
        {active && (
          <div className="ml-auto w-2 h-2 rounded-full bg-primary dark:bg-dark-primary" />
        )}
      </button>
      <Button
        onClick={() => {
          if (workspace) {
            setModal({
              type: "workspace-form",
              data: workspace as Workspace,
            });
          } else {
            setModal({
              type: "project-form",
              data: project as Project,
            });
          }
        }}
        variant="secondary"
        text="Edit"
      />
    </div>
  );
}
