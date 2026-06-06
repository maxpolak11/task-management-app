import { Plus } from "lucide-react";
import React from "react";

import { type ModalState } from "../../App";
import { useProjects } from "../../hooks/useProjects.ts";
import { useUIStore } from "../../store/useUIStore";
import ModalButton from "./ModalButton";
import { ModalWrapper } from "./ModalWrapper.tsx";

type Props = {
  modal: ModalState;
  onClose: () => void;
  setModal: React.Dispatch<React.SetStateAction<ModalState>>;
};

export const ProjectModal = ({ modal, onClose, setModal }: Props) => {
  const activeProjectId = useUIStore((state) => state.activeProjectId);
  const { projects } = useProjects();

  if (modal.type !== "project") return null;

  return (
    <ModalWrapper
      modal={modal}
      type="project"
      onClose={onClose}
      header="Select Project"
    >
      <div className="space-y-2">
        {projects.map((project) => (
          <React.Fragment key={project.id}>
            <ModalButton
              active={project.id == activeProjectId ? true : false}
              key={project.id}
              project={project}
              setModal={setModal}
            />
          </React.Fragment>
        ))}

        {/* Opcja stworzenia nowego */}
        <button
          className="flex items-center gap-4 w-full p-3 mt-4 rounded-xl transition-all text-left card empty muted hover:border-primary dark:hover:border-dark-primary hover:text-text dark:hover:text-dark-text"
          onClick={() => {
            setModal({ type: "project-form" });
          }}
        >
          <div className="w-10 h-10 rounded-lg flex items-center justify-center">
            <Plus size={20} />
          </div>
          <span className="font-medium">Create New Project</span>
        </button>
      </div>
    </ModalWrapper>
  );
};
