import { Moon, Sun } from "lucide-react";
import React from "react";
import { useEffect, useState } from "react";

interface ThemeToggleProps {
  theme: "dark" | "light" | "system";
  toggleTheme: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  theme,
  toggleTheme,
}) => {
  // Get system theme
  const getSystemTheme = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

  // save it in state
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);

  // listen for theme changes from systes/browser
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handler = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? "dark" : "light");
    };

    media.addEventListener("change", handler);

    return () => media.removeEventListener("change", handler);
  }, []);

  // set real theme
  const effectiveTheme = theme === "system" ? systemTheme : theme;

  return (
    <div className="shink-0">
      <button
        onClick={toggleTheme}
        className="p-2.5 rounded-full border transition-all duration-300 ease-in-out focus:outline-none card hover:border-primary hover:dark:border-dark-primary"
        aria-label="Zmień motyw"
      >
        <div className="relative w-5 h-5 overflow-hidden">
          <span
            className={`absolute inset-0 transform transition-transform duration-300 ease-in-out ${
              effectiveTheme === "dark"
                ? "translate-y-0 rotate-0 scale-100"
                : "translate-y-10 rotate-45 scale-0"
            }`}
          >
            <Sun className="w-5 h-5" />
          </span>

          <span
            className={`absolute inset-0 transform transition-transform duration-300 ease-in-out ${
              effectiveTheme === "light"
                ? "translate-y-0 rotate-0 scale-100"
                : "-translate-y-10 -rotate-45 scale-0"
            }`}
          >
            <Moon className="w-5 h-5" />
          </span>
        </div>
      </button>
    </div>
  );
};
