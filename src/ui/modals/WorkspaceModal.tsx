import { Plus } from "lucide-react";
import React from "react";

import { type ModalState } from "../../App";
import { useWorkspaces } from "../../hooks/useWorkspaces.ts";
import { useUIStore } from "../../store/useUIStore.ts";
import ModalButton from "./ModalButton";
import { ModalWrapper } from "./ModalWrapper.tsx";

type Props = {
  modal: ModalState;
  onClose: () => void;
  setModal: React.Dispatch<React.SetStateAction<ModalState>>;
};

export const WorkspaceModal = ({ modal, onClose, setModal }: Props) => {
  const activeWorkspaceId = useUIStore((state) => state.activeWorkspaceId);
  const { workspaces } = useWorkspaces();
  const activeWorkspace = workspaces.find((p) => p.id === activeWorkspaceId);

  if (modal.type !== "workspace") return null;

  return (
    <ModalWrapper
      modal={modal}
      type="workspace"
      onClose={onClose}
      header="Select Workspace"
    >
      <div className="space-y-2">
        <ModalButton
          workspace={activeWorkspace}
          active={true}
          setModal={setModal}
        />

        {/* Inne Workspace'y */}

        {workspaces.map((workspace) => (
          <React.Fragment key={workspace.id}>
            {workspace != activeWorkspace && (
              <ModalButton
                key={workspace.id}
                workspace={workspace}
                setModal={setModal}
              />
            )}
          </React.Fragment>
        ))}

        {/* Opcja stworzenia nowego */}
        <button
          className="flex items-center gap-4 w-full p-3 mt-4 rounded-xl transition-all text-left card empty muted hover:border-primary dark:hover:border-dark-primary hover:text-text dark:hover:text-dark-text"
          onClick={() => {
            setModal({ type: "workspace-form" });
          }}
        >
          <div className="w-10 h-10 rounded-lg flex items-center justify-center">
            <Plus size={20} />
          </div>
          <span className="font-medium">Create New Workspace</span>
        </button>
      </div>
    </ModalWrapper>
  );
};
