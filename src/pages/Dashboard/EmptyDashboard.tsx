import { useState } from "react";

import { EmptyState } from "../../ui/EmptyStates";
import { QuickStartModal } from "./QuickStartModal";

export default function EmptyDashboard() {
  const [isQuickStartOpen, setIsQuickStartOpen] = useState(false);

  return (
    <>
      <EmptyState type="dashboard" onAction={() => setIsQuickStartOpen(true)} />
      <QuickStartModal
        isOpen={isQuickStartOpen}
        onClose={() => setIsQuickStartOpen(false)}
      />
    </>
  );
}
