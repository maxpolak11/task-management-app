import { memo } from "react";

export const AppLogo = memo(
  ({ className = "w-8 h-8" }: { className?: string }) => {
    return (
      <svg
        className={className}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M60 10H29.96C18.14 10.06 9.47 14.16 10 30v40c0 11.05 8.95 20 20 20h40C81.05 90 90 81.05 90 70V50"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M35 50L50 65L85 20"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  },
);
