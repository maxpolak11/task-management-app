import { ChevronDown, FolderKanban } from "lucide-react";

import { type ModalState } from "../App";
import { useProjects } from "../hooks/useProjects";
import { useUIStore } from "../store/useUIStore";

type Props = {
  setModal: React.Dispatch<React.SetStateAction<ModalState>>;
};
export default function ProjectSwitcher({ setModal }: Props) {
  const activeProjectId = useUIStore((state) => state.activeProjectId);
  const { projects } = useProjects();
  const activeProject = projects.find((p) => p.id === activeProjectId);

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm muted">Project:</span>

      <button
        onClick={() => {
          setModal({ type: "project" });
        }}
        className="
      flex items-center gap-2
      h-11 px-3
      card
      rounded-xl
      hover:border-primary
      dark:hover:border-dark-primary
      transition-all duration-200
    "
      >
        <div
          className="
        w-7 h-7
        rounded-lg
        bg-primary/10
        dark:bg-dark-primary/20
        flex items-center justify-center
      "
        >
          <FolderKanban className="w-4 h-4 primary-text" />
        </div>

        <span className="text-sm font-medium">
          {activeProject?.name ?? "Loading..."}
        </span>

        <ChevronDown className="w-4 h-4" />
      </button>
    </div>
  );
}
