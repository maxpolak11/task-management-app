import { ClipboardList, Users } from "lucide-react";
import type { ReactElement } from "react";
import { NavLink } from "react-router-dom";

import { useUIStore } from "../../store/useUIStore";
import { ModalWrapper } from "../../ui/modals/ModalWrapper";

interface QuickStartProps {
  isOpen: boolean;
  onClose: () => void;
}

type QuickStartButtonProps = {
  action: {
    title: string;
    description: string;
    icon: ReactElement;
    onClick: () => void; // Poprawione z 'void' na funkcję zwracającą void
  };
};

export const QuickStartModal = ({ isOpen, onClose }: QuickStartProps) => {
  const openTaskModal = useUIStore((s) => s.openTaskModal);
  if (!isOpen) return null;

  const actions = [
    {
      title: "Create your first task",
      description: "Start tracking your progress immediately.",
      icon: <ClipboardList className="primary-text" />,
      onClick: () => {
        openTaskModal();
        onClose();
      },
    },
    {
      title: "Invite your team",
      description: "Collaboration is better. Add members to your space.",
      icon: <Users className="blue-text" />,
      onClick: () => {},
    },
  ];

  return (
    <ModalWrapper
      modal={{ type: "quick-start" }}
      type="quick-start"
      onClose={onClose}
      header="What would you like to do first?"
      subheader="Get up to speed with Fluxio in seconds."
    >
      <div className="grid gap-3">
        <QuickStartButton action={actions[0]} />
        <NavLink to="/team#invite">
          <QuickStartButton action={actions[1]} />
        </NavLink>
      </div>
    </ModalWrapper>
  );
};

function QuickStartButton({ action }: QuickStartButtonProps) {
  return (
    <button
      onClick={action.onClick}
      className="w-full group flex items-start gap-4 p-4 rounded-xl border transition-all text-left cursor-pointer border-border dark:border-dark-border bg-bg dark:bg-dark-bg hover:bg-primary/5 hover:border-primary dark:hover:bg-dark-primary/5 dark:hover:border-dark-primary"
    >
      <div className="p-3 rounded-lg transition-transform bg-surface dark:bg-dark-surface">
        {action.icon}
      </div>
      <div className="flex-1">
        <h3 className="font-semibold transition-colors group-hover:text-primary dark:group-hover:text-dark-primary">
          {action.title}
        </h3>
        <p className="text-sm muted leading-relaxed">{action.description}</p>
      </div>
    </button>
  );
}
