export const Pill = ({ text }: { text: string }) => {
  return (
    <span className="ml-3 inline-flex items-center justify-center rounded-full primary-text bg-primary/15 border border-primary/20 w-8 h-7 text-base font-medium">
      {text}
    </span>
  );
};
