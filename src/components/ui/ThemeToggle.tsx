import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme(); // Pobierasz stan globalny
  const options = [
    { id: "light", label: "Light", icon: <Sun size={16} /> },
    { id: "dark", label: "Dark", icon: <Moon size={16} /> },
    { id: "system", label: "System", icon: <Monitor size={16} /> },
  ];

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-gray-400 px-1">
        Motyw aplikacji
      </label>

      <div className="relative flex p-1 bg-[#1a1c26] border border-gray-800 rounded-2xl w-fit">
        {/* Pływające tło wyboru */}
        <div
          className="absolute h-[calc(100%-8px)] bg-purple-600 rounded-xl transition-all duration-300 ease-in-out shadow-[0_0_15px_rgba(147,51,234,0.3)]"
          style={{
            width: `calc(${100 / options.length}% - 4px)`,
            left: `calc(${options.findIndex((o) => o.id === theme) * (100 / options.length)}% + 4px)`,
          }}
        />

        {options.map((option) => (
          <label
            key={option.id}
            className="relative z-10 flex items-center gap-2 px-6 py-2.5 cursor-pointer min-w-27.5 justify-center transition-colors duration-300"
          >
            <input
              type="radio"
              name="theme"
              value={option.id}
              checked={theme === option.id}
              onChange={(e) =>
                setTheme(e.target.value as "light" | "dark" | "system")
              }
              className="sr-only" // Ukrywa domyślne radio
            />
            <span
              className={`transition-colors duration-300 flex items-center gap-2 text-sm font-semibold ${
                theme === option.id
                  ? "text-white"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {option.icon}
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
};
