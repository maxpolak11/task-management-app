import { ClipboardList, FolderPlus, Users } from "lucide-react";

import Button from "./Button";

interface EmptyStateProps {
  type: "projects" | "tasks" | "team";
  onAction: () => void;
}

export const EmptyState = ({ type, onAction }: EmptyStateProps) => {
  const configs = {
    projects: {
      title: "Brak projektów",
      description:
        "Projekty pozwalają grupować zadania tematycznie. Stwórz swój pierwszy obszar roboczy.",
      icon: <FolderPlus className="text-primary" size={40} />,
      buttonText: "Nowy Projekt",
    },
    tasks: {
      title: "Lista jest pusta",
      description: "Dodaj swoje pierwsze zadanie, aby nic Ci nie umknęło.",
      icon: <ClipboardList className="text-primary" size={40} />,
      buttonText: "Dodaj Zadanie",
    },
    team: {
      title: "Gdzie jest Twój zespół?",
      description:
        "Współpraca to klucz do sukcesu. Zaproś osoby, z którymi pracujesz, aby przypisywać im zadania.",
      icon: <Users className="text-primary" size={40} />,
      buttonText: "Zaproś członków",
    },
  };

  const config = configs[type] || configs.tasks;

  return (
    <div className="h-full items-center flex">
      <div className="p-8 text-center card empty m-auto flex flex-col items-center">
        {/* Ikona w okręgu z poświatą */}
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_bg-primary/10]">
          {config.icon}
        </div>

        <h3 className="text-xl font-bold mb-2">{config.title}</h3>
        <p className="muted max-w-sm mb-8 leading-relaxed">
          {config.description}
        </p>

        <Button
          variant="primary"
          onClick={onAction}
          plusIcon
          text={config.buttonText}
        />
      </div>
    </div>
  );
};
