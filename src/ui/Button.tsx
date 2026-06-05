import {
  Check,
  Plus,
  RotateCcw,
  SendHorizontal,
  Trash2,
  X,
} from "lucide-react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "primaryTransparent" | "secondary" | "delete" | "green";
  size?: "big" | "medium" | "small";
  text?: string;
  plusIcon?: boolean;
  sendIcon?: boolean;
  deleteIcon?: boolean;
  resendIcon?: boolean;
  checkIcon?: boolean;
  header?: boolean;
  cancelIcon?: boolean;
};

export default function Button({
  plusIcon = false,
  sendIcon = false,
  deleteIcon = false,
  resendIcon = false,
  checkIcon = false,
  cancelIcon = false,
  size = "big",
  header = false,
  text = "",
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const sizes = {
    big: "px-8 py-3 text-sm font-medium",
    medium: "px-6 py-2.5 text-sm font-medium",
    small: "px-4 py-2 text-xs font-normal",
  };

  const base = header
    ? "h-11 inline-flex items-center justify-center gap-2 rounded-lg transition duration-200 cursor-pointer px-3 py-0"
    : "inline-flex items-center justify-center gap-2 rounded-xl font-bold transition duration-200 cursor-pointer ";

  const variants = {
    primary:
      "text-white bg-primary dark:bg-dark-primary hover:shadow-[0_10px_30px_rgba(139,92,246,0.35)] transition",
    primaryTransparent:
      "border font-medium text-sm border-primary/30 dark:border-dark-primary/30 bg-primary/5 dark:bg-dark-primary/5 text-primary dark:text-dark-primary hover:bg-primary dark:hover:bg-dark-primary hover:text-white",
    secondary:
      "border font-medium border-border dark:border-dark-border bg-bg dark:bg-dark-surface hover:bg-surface dark:hover:bg-dark-bg",
    delete:
      "font-medium border border-red dark:border-dark-border text-red bg-bg dark:bg-dark-surface hover:bg-surface dark:hover:bg-dark-bg hover:border-red",
    green:
      "font-medium border border-green/15 dark:border-dark-green/15 text-green bg-bg dark:bg-dark-surface hover:bg-surface dark:hover:bg-dark-bg hover:border-green",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {plusIcon && <Plus className="w-4.5 h-4.5 stroke-[2.5]" />}
      {deleteIcon && <Trash2 className="w-4 h-4 stroke-2" />}
      {resendIcon && <RotateCcw className="w-4 h-4 stroke-2" />}
      {checkIcon && <Check className="w-4 h-4 stroke-2" />}
      {cancelIcon && <X className="w-4 h-4 stroke-2" />}
      {text}
      {sendIcon && <SendHorizontal className="w-4.5 h-4.5 stroke-[2.5] ml-2" />}
    </button>
  );
}
