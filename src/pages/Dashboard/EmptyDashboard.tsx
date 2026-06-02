import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import { type openTaskModalContext } from "../../context/AppDataProvider";
import { EmptyState } from "../../ui/EmptyStates";
import { QuickStartModal } from "./QuickStartModal";

export default function EmptyDashboard() {
  const [isQuickStartOpen, setIsQuickStartOpen] = useState(false);
  const { openTaskModal } = useOutletContext<openTaskModalContext>();

  return (
    <>
      <EmptyState type="dashboard" onAction={() => setIsQuickStartOpen(true)} />
      <QuickStartModal
        isOpen={isQuickStartOpen}
        onClose={() => setIsQuickStartOpen(false)}
        onCreateTask={() => {
          setIsQuickStartOpen(false); // close
          openTaskModal(); // open new task
        }}
      />
    </>
  );
}
