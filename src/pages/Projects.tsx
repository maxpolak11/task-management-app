// src/components/ProjectsPage.jsx
import { Folder, Lock, MoreVertical } from "lucide-react";
import { useState } from "react";

import { useAppData } from "../context/AppDataProvider";
import Header from "../layout/Header";
import Button from "../ui/Button";
import { EmptyState } from "../ui/EmptyStates";

type ProjectCardProps = {
  title: string;
  tasks: string;
  progress: number;
  members: string[];
  isPrivate: boolean;
};

const ProjectCard = ({
  title,
  tasks,
  progress,
  members,
  isPrivate = false,
}: ProjectCardProps) => {
  return (
    <div className="border p-5 rounded-2xl transition-all cursor-pointer group shadow-lg border-border dark:border-dark-border bg-surface dark:bg-dark-surface hover:border-primary dark:hover:border-dark-primary">
      <div className="flex justify-between items-start mb-6">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${isPrivate ? "bg-emerald-500/20 text-emerald-500" : "bg-purple-600/20 text-purple-500"}`}
        >
          {isPrivate ? <Lock size={22} /> : <Folder size={22} />}
        </div>
        <button className="transition-colors text-muted hover:text-text dark:text-dark-muted dark:hover:text-bg">
          <MoreVertical size={20} />
        </button>
      </div>

      <h3 className="mb-1">{title}</h3>
      <p className="text-sm mb-6 text-muted dark:text-dark-muted">{tasks}</p>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-xs font-medium">
          <span className="text-muted dark:text-dark-muted">Progress</span>
          <span className="text-primary dark:text-dark-primary">
            {progress}%
          </span>
        </div>
        <div className="w-full h-2 rounded-full overflow-hidden bg-bg dark:bg-dark-bg">
          <div
            className={`h-full transition-all duration-500 ${isPrivate ? "bg-green" : "bg-primary dark:bg-dark-primary"}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border dark:border-dark-border">
        <div className="flex -space-x-2">
          {members.map((m, i) => (
            <img
              key={i}
              src={m}
              className="w-8 h-8 rounded-full border-2 border-[#1a1c26]"
              alt="member"
            />
          ))}
          {!isPrivate && (
            <div className="w-8 h-8 rounded-full bg-gray-700 border-2 border-[#1a1c26] flex items-center justify-center text-[10px] text-white">
              +2
            </div>
          )}
        </div>
        <span className="text-[10px] px-2 py-1 bg-gray-800 text-gray-400 rounded-md uppercase font-bold tracking-tighter">
          {isPrivate ? "Prywatny" : "Zespół"}
        </span>
      </div>
    </div>
  );
};

export default function ProjectsPage() {
  const [, setIsModalOpen] = useState(false);
  const { projects, appDataLoading } = useAppData();

  if (appDataLoading) return;

  if (!projects[0]) {
    return <EmptyState type="projects" onAction={() => setIsModalOpen(true)} />;
  } else {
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
                  project.tasksCount
                    ? project.tasksCount + " tasks"
                    : "No Tasks"
                }
                progress={
                  project.tasksCount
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
              small
              plusIcon
            />
          </div>
        </div>
      </>
    );
  }
}
