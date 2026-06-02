import { ClipboardList, Users, X } from "lucide-react";
import { useOutletContext } from "react-router-dom";

interface QuickStartProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTask: () => void;
}

type OutletContextType = {
  openTeamModal: () => void;
};

export const QuickStartModal = ({
  isOpen,
  onClose,
  onCreateTask,
}: QuickStartProps) => {
  const { openTeamModal } = useOutletContext<OutletContextType>();
  if (!isOpen) return null;

  const actions = [
    {
      title: "Create your first task",
      description: "Start tracking your progress immediately.",
      icon: <ClipboardList className="primary-text" />,
      onClick: () => {
        onCreateTask();
        onClose();
      },
    },
    {
      title: "Invite your team",
      description: "Collaboration is better. Add members to your space.",
      icon: <Users className="blue-text" />,
      onClick: () => {
        openTeamModal();
        onClose();
      },
    },
  ];

  return (
    <div className="fixed inset-0 z-1000 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 backdrop-blur-md transition-opacity bg-surface/50 dark:bg-dark-surface/50"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg rounded-2xl shadow-2xl animate-in fade-in zoom-in duration-300 card">
        <div className="p-6 border-b flex justify-between items-center border-border dark:border-dark-border">
          <div className="text-left">
            <h2>What would you like to do first?</h2>
            <p className="mt-1">Get up to speed with Fluxio in seconds.</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full transition-colors muted hover:text-bg hover:bg-muted dark:hover:text-bg dark:hover:bg-dark-bg"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 grid gap-3">
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={action.onClick}
              className="group flex items-start gap-4 p-4 rounded-xl border transition-all text-left cursor-pointer border-border dark:border-dark-border bg-bg dark:bg-dark-bg hover:bg-primary/5 hover:border-primary dark:hover:bg-dark-primary/5 dark:hover:border-dark-primary"
            >
              <div className="p-3 rounded-lg transition-transform bg-surface dark:bg-dark-surface">
                {action.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold transition-colors group-hover:text-primary dark:group-hover:text-dark-primary">
                  {action.title}
                </h3>
                <p className="text-sm muted leading-relaxed">
                  {action.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
