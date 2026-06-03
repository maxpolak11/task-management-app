import { X } from "lucide-react";
import { useEffect } from "react";

type ModalType = string | null;

type Props = {
  modal: { type: ModalType };
  type: Exclude<ModalType, null>;
  onClose: () => void;
  children: React.ReactNode;
  header?: string;
  subheader?: string;
};

export function ModalWrapper({
  modal,
  type,
  onClose,
  children,
  header,
  subheader,
}: Props) {
  const isOpen = modal.type === type;

  useEffect(() => {
    if (!isOpen) return;

    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto p-4 bg-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="min-h-full flex items-center justify-center">
        <div
          className="w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl bg-bg dark:bg-dark-surface border border-border dark:border-dark-border p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="pb-6 flex justify-between items-center">
            <div className="text-left">
              <h3 className="font-bold">{header}</h3>
              {subheader && <p className="mt-1 muted text-base">{subheader}</p>}
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full transition-colors muted hover:text-bg hover:bg-muted dark:hover:text-bg dark:hover:bg-dark-bg"
            >
              <X size={20} />
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
