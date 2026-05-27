import { Plus, X } from "lucide-react";
import React from "react";

import { type ModalState } from "../../App";
import { useAppData } from "../../context/AppDataProvider";
import ModalButton from "./ModalButton";

type Props = {
  modal: string | null;
  onClose: () => void;
  setModal: React.Dispatch<React.SetStateAction<ModalState>>;
};

export const ProjectModal = ({ modal, onClose, setModal }: Props) => {
  const { projects, activeProjectId } = useAppData();

  if (modal !== "project") return null;

  return (
    <div className="fixed inset-0 z-999 flex items-center justify-center">
      <div
        className="absolute inset-0 backdrop-blur-sm transition-opacity bg-bg/60 dark:bg-dark-bg/60"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md border  rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 bg-bg dark:bg-dark-bg border-border dark:border-dark-border">
        <div className="p-6 border-b flex justify-between items-center border-border dark:border-dark-border">
          <h2>Select Project</h2>
          <button
            onClick={onClose}
            className="transition-colors text-muted dark:text-dark-muted hover:text-text  dark:hover:text-dark-text"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 space-y-2">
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
      </div>
    </div>
  );
};
