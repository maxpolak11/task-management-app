import { Plus, FolderPlus, ClipboardList, Users } from "lucide-react";
import { BarChart2 } from "lucide-react";
import { useState } from "react";
import { QuickStartModal } from "./QuickStartModal";
import TaskModal from "./TaskModal";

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
    <div className="p-8 text-center card empty m-auto flex flex-col items-center">
      {/* Ikona w okręgu z poświatą */}
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_bg-primary/10]">
        {config.icon}
      </div>

      <h3 className="text-xl font-bold text-white mb-2">{config.title}</h3>
      <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
        {config.description}
      </p>

      <button
        onClick={onAction}
        className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-bg-primary/20"
      >
        <Plus size={20} />
        {config.buttonText}
      </button>
    </div>
  );
};

export const EmptyKanban = () => {
  const columns = ["To Do", "In Progress", "Done"];

  return (
    <div className="flex gap-6 h-full p-6 overflow-x-auto">
      {columns.map((col) => (
        <div key={col} className="flex-1 min-w-75">
          {/* Nagłówek kolumny */}
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="text-gray-400 font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500"></span>
              {col}
            </h3>
            <span className="text-gray-600 text-sm">0</span>
          </div>

          {/* Pusta przestrzeń na karty */}
          <div className="border-2 border-dashed border-gray-800 rounded-2xl h-125 flex flex-col items-center justify-center p-6 transition-colors hover:border-gray-700 group">
            <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center mb-3 group-hover:bg-purple-600/20 transition-all">
              <Plus
                className="text-gray-600 group-hover:text-purple-500"
                size={24}
              />
            </div>
            <p className="text-gray-500 text-sm text-center">
              Brak zadań w "{col}"<br />
              <span className="text-gray-600 text-xs">
                Kliknij +, aby dodać
              </span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export const EmptyDashboard = () => {
  interface Workspace {
    id: string;
    name: string;
  }

  const [isQuickStartOpen, setIsQuickStartOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [activeWorkspace] = useState<Workspace>();

  return (
    <div className="p-6 space-y-8 m-auto">
      {/* Główny obszar z CTA */}
      <div className="card empty rounded-3xl p-12 flex flex-col items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-primary-dark/20 rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-12">
            <BarChart2 className="text-primary" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Your dashboard is ready
          </h2>
          <p className="text-gray-400 mb-8 max-w-md">
            Project statistics and insights will appear here. Take the first
            step by setting up your workspace or creating a task.
          </p>
          <button
            onClick={() => setIsQuickStartOpen(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-purple-500/20 cursor-pointer"
          >
            Get Started
          </button>
          <QuickStartModal
            isOpen={isQuickStartOpen}
            onClose={() => setIsQuickStartOpen(false)}
            onCreateTask={() => {
              setIsQuickStartOpen(false); // Zamykamy wybór
              setIsTaskModalOpen(true); // Otwieramy formularz zadania
            }}
          />
          <TaskModal
            isOpen={isTaskModalOpen}
            onClose={() => setIsTaskModalOpen(false)}
            workspaceId={activeWorkspace?.id}
          />
        </div>
      </div>
    </div>
  );
};
