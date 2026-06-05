import { CalendarDays } from "lucide-react";

export function InputSelectArrow() {
  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </div>
  );
}

export function InputSelectCalendar() {
  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
      <CalendarDays width="20" height="20" />
    </div>
  );
}
