import { ThemeToggle } from "../components/ui/ThemeToggle";
import { useState } from "react";

function Settings() {
  // Zdefiniuj typ (najlepiej nad komponentem)
  type ThemeType = "light" | "dark" | "system";

  // Wewnątrz komponentu:
  const [theme, setTheme] = useState<ThemeType>("dark");

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Settings</h2>
      </div>
      <div className="space-y-6 bg-dark-gray p-6 rounded-xl border border-gray">
        <h2 className="text-md font-medium text-white">Appearance</h2>
        <ThemeToggle />
      </div>
    </div>
  );
}

export default Settings;
