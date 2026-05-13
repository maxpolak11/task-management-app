// src/pages/Kanban.tsx
import { useState } from "react";
import KanbanBoard from "../components/Kanban/KanbanBoard"; // Ścieżka do Twojego nowego komponentu
import { useTasks } from "../context/TaskContext"; // Ścieżka do Twojego hooka
import TaskModal from "../components/ui/TaskModal";
import { EmptyKanban } from "../components/ui/EmptyStates";

const Kanban = () => {
  interface Workspace {
    id: string;
    name: string;
  }
  const [activeWorkspace] = useState<Workspace>();

  // POBIERAMY DANE TUTAJ
  const { tasks } = useTasks();

  // Stany dla modali (edycja/dodawanie)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<any>(null);

  const handleEditClick = (task: any) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-dark">
      {tasks.length === 0 ? (
        <EmptyKanban />
      ) : (
        <div>
          {/* Przekazujemy tasks do komponentu tablicy */}
          <KanbanBoard
            tasks={tasks}
            onEditTask={handleEditClick}
            onAddTask={handleAddNew}
          />
        </div>
      )}
      {/* Modal, który obsługuje zarówno edycję jak i dodawanie */}
      {isModalOpen && (
        <TaskModal
          isOpen={true}
          taskToEdit={taskToEdit}
          onClose={() => setIsModalOpen(false)}
          workspaceId={activeWorkspace?.id}
        />
      )}
    </div>
  );
};

export default Kanban;
