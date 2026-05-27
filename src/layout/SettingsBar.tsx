import { type ModalState } from "../App";
import { useTheme } from "../context/ThemeContext";
import ProjectSwitcher from "./ProjectSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { UserProfileDropdown } from "./UserProfileDropdown";

type Props = {
  setModal: React.Dispatch<React.SetStateAction<ModalState>>;
};
export default function SettingsBar({ setModal }: Props) {
  const { theme, setTheme } = useTheme();

  const handleToggleTheme = () => {
    setTheme(theme == "light" ? "dark" : "light");
  };

  return (
    <div className="absolute right-6 space-x-5 flex items-center">
      <ProjectSwitcher setModal={setModal} />
      <ThemeToggle
        theme={theme as "light" | "dark"}
        toggleTheme={handleToggleTheme}
      />
      <UserProfileDropdown />
    </div>
  );
}
