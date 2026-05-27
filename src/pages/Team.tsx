import { useState } from "react";

import { useAppData } from "../context/AppDataProvider";
import { EmptyState } from "../ui/EmptyStates";

export default function Team() {
  // const [isModalOpen, setIsModalOpen] = useState(false);
  const [, setIsModalOpen] = useState(false);
  const { appDataLoading } = useAppData();

  if (appDataLoading) {
    return;
  } else {
    return <EmptyState type="team" onAction={() => setIsModalOpen(true)} />;
  }
}
