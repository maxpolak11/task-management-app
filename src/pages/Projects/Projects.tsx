import { useOutletContext } from "react-router-dom";

import { useAppData } from "../../context/AppDataProvider";
import Header from "../../layout/Header";
import Button from "../../ui/Button";
import { ProjectCard } from "./ProjectCard";

type OutletContextType = {
  newProjectModal: () => void;
};

export default function ProjectsPage() {
  const { projects, appDataLoading } = useAppData();
  const { newProjectModal } = useOutletContext<OutletContextType>();

  if (appDataLoading) return;
  return (
    <>
      <Header heading="Projects" />
      <div className="grid grid-cols-3 gap-6">
        {/* Twoje karty projektów */}
        {projects.map((project) => {
          return (
            <ProjectCard
              key={project.id}
              title={project.name}
              tasks={
                project.tasksCount ? project.tasksCount + " tasks" : "No Tasks"
              }
              progress={
                project.tasksCount && project.tasksCompleted
                  ? (project.tasksCompleted / project.tasksCount) * 100
                  : 100
              }
              isPrivate
              members={[
                "https://i.pravatar.cc/150?u=1",
                "https://i.pravatar.cc/150?u=2",
              ]}
            />
          );
        })}
        <div className="flex items-center justify-center border-2 border-dashed p-5 rounded-2xl transition-all group shadow-lg border-border dark:border-dark-border bg-surface dark:bg-dark-surface">
          <Button
            variant="primaryTransparent"
            text="New Project"
            size="medium"
            plusIcon
            onClick={newProjectModal}
          />
        </div>
      </div>
    </>
  );
}
