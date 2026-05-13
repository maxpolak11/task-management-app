import { useState } from "react";
import { useTasks } from "../context/TaskContext"; // Ścieżka do Twojego hooka
import { EmptyState } from "../components/ui/EmptyStates";

export default function Team() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { tasks } = useTasks();

  if (tasks.length === 0) {
    return <EmptyState type="team" onAction={() => setIsModalOpen(true)} />;
  } else {
    return <h2>Team</h2>;
  }
}
