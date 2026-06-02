import { Plus, SendHorizontal } from "lucide-react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "primaryTransparent" | "secondary" | "delete";
  text?: string;
  plusIcon?: boolean;
  sendIcon?: boolean;
  small?: boolean;
  header?: boolean;
};

export default function Button({
  plusIcon = false,
  sendIcon = false,
  small = false,
  header = false,
  text = "",
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const padding = small ? "px-6 py-2.5" : "px-8 py-3";

  const base = header
    ? "text-sm font-medium h-11 inline-flex items-center justify-center gap-2 rounded-lg transition duration-200 cursor-pointer px-3 py-0"
    : "inline-flex items-center justify-center gap-2 rounded-xl font-bold transition duration-200 cursor-pointer " +
      padding;

  const variants = {
    primary:
      "text-white bg-primary dark:bg-dark-primary hover:shadow-[0_10px_30px_rgba(139,92,246,0.35)] transition",
    primaryTransparent:
      "border font-medium text-sm border-primary/30 dark:border-dark-primary/30 bg-primary/5 dark:bg-dark-primary/5 text-primary dark:text-dark-primary hover:bg-primary dark:hover:bg-dark-primary hover:text-white",
    secondary:
      "border font-medium border-border dark:border-dark-border bg-bg dark:bg-dark-surface hover:bg-surface dark:hover:bg-dark-bg",
    delete:
      "font-medium border border-red dark:border-dark-border text-red bg-bg dark:bg-dark-surface hover:bg-surface dark:hover:bg-dark-bg hover:border-red",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${padding} ${className}`}
      {...props}
    >
      {plusIcon && <Plus className="w-4.5 h-4.5 stroke-[2.5]" />}
      {text}
      {sendIcon && <SendHorizontal className="w-4.5 h-4.5 stroke-[2.5] ml-2" />}
    </button>
  );
}
