import { Plus, X } from "lucide-react";

export const WorkspaceModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-999 flex items-center justify-center">
      {/* Tło z blurem */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Kontener Modala */}
      <div className="relative w-full max-w-md bg-[#1A1A1A] border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-white">Select Workspace</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 space-y-2">
          {/* Aktywny Workspace */}
          <button className="flex items-center gap-4 w-full p-3 bg-white/5 border border-purple-500/50 rounded-xl text-white transition-all hover:bg-white/10 text-left">
            <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center font-bold">
              P
            </div>
            <div>
              <p className="font-medium">Private Workspace</p>
              <p className="text-xs text-gray-400 font-normal text-wrap">
                Your personal space
              </p>
            </div>
            <div className="ml-auto w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_purple]" />
          </button>

          {/* Opcja stworzenia nowego */}
          <button className="flex items-center gap-4 w-full p-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all text-left border border-dashed border-white/10 mt-4">
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
              <Plus size={20} />
            </div>
            <span className="font-medium">Create New Workspace</span>
          </button>
        </div>
      </div>
    </div>
  );
};
