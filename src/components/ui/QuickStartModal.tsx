import { ClipboardList, Users, X } from "lucide-react";

interface QuickStartProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTask: () => void; // Dodajemy to
}

export const QuickStartModal = ({
  isOpen,
  onClose,
  onCreateTask,
}: QuickStartProps) => {
  if (!isOpen) return null;

  const actions = [
    {
      title: "Create your first task",
      description: "Start tracking your progress immediately.",
      icon: <ClipboardList className="text-purple-500" />,
      onClick: () => {
        onCreateTask();
        console.log("New task");
        onClose();
      },
    },
    {
      title: "Invite your team",
      description: "Collaboration is better. Add members to your space.",
      icon: <Users className="text-blue-500" />,
      onClick: () => {
        console.log("Invite team");
        onClose();
      },
    },
  ];

  return (
    <div className="fixed inset-0 z-1000 flex items-center justify-center p-4">
      {/* Backdrop z mocniejszym blurem dla fokusu */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-dark-gray border border-gray rounded-2xl shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="p-6 border-b border-gray flex justify-between items-center">
          <div className="text-left">
            <h2 className="text-xl font-bold text-white">
              What would you like to do first?
            </h2>
            <p className="text-sm text-light-gray mt-1">
              Get up to speed with Fluxio in seconds.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-full transition-colors text-light-gray hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 grid gap-3">
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={action.onClick}
              className="group flex items-start gap-4 p-4 rounded-xl border border-light-gray/30 bg-gray hover:bg-gray/60 hover:border-purple-500/40 transition-all text-left cursor-pointer"
            >
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 transition-transform">
                {action.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white group-hover:text-purple-400 transition-colors">
                  {action.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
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
