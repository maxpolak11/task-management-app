// src/components/ProjectsPage.jsx
import { useState, useEffect } from "react";
import { Folder, MoreVertical, Lock } from "lucide-react";
import { EmptyState } from "../components/ui/EmptyStates";
import { supabase } from "../lib/supabase";

type ProjectCardProps = {
  title: string;
  tasks: number;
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
    <div className="bg-[#1a1c26] border border-gray-800 p-5 rounded-2xl hover:border-purple-500/50 transition-all cursor-pointer group shadow-lg">
      <div className="flex justify-between items-start mb-6">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${isPrivate ? "bg-emerald-500/20 text-emerald-500" : "bg-purple-600/20 text-purple-500"}`}
        >
          {isPrivate ? <Lock size={22} /> : <Folder size={22} />}
        </div>
        <button className="text-gray-500 hover:text-white transition-colors">
          <MoreVertical size={20} />
        </button>
      </div>

      <h3 className="text-white font-bold text-lg mb-1">{title}</h3>
      <p className="text-gray-500 text-sm mb-6">{tasks} zadań w toku</p>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-xs font-medium">
          <span className="text-gray-400">Postęp</span>
          <span className="text-purple-400">{progress}%</span>
        </div>
        <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${isPrivate ? "bg-emerald-500" : "bg-purple-600"}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-800">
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
  const [loading, setLoading] = useState(true);

  const { activeWorkspace } = useWorkspace();
  useEffect(() => {
    if (!activeWorkspace) return;

    fetchProjects();
  }, [activeWorkspace]);

  interface Project {
    id: string;
    name: string;
  }
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchWorkspaces = async () => {
      setLoading(true);
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from("projects")
          .select("*")
          .eq("owner_id", user.id)
          .eq("workspace_id", activeWorkspace);
        console.log(
          "Projects from " + user.id + ", workspace id = " + activeWorkspace[0],
        );
        if (data) {
          console.log(
            "Projects from " + user.id + ", workspace id = " + activeWorkspace,
          );
          setProjects(data);
          // Ustawiamy pierwszy jako aktywny, jeśli nic nie jest wybrane
        } else {
          console.log(error);
        }
      }
    };
    fetchWorkspaces();
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  if (projects.length === 0) {
    return <EmptyState type="projects" onAction={() => setIsModalOpen(true)} />;
  } else {
    return (
      <div>
        {/* HEADER: Tytuł i przycisk obok siebie */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-medium text-white">Projects</h2>
          <button className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg font-medium transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20 text-md cursor-pointer">
            <span className="text-xl">+</span> New Project
          </button>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {/* Twoje karty projektów */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProjectCard
              title="Redesign Landing Page"
              tasks={12}
              progress={65}
              isPrivate
              members={[
                "https://i.pravatar.cc/150?u=1",
                "https://i.pravatar.cc/150?u=2",
              ]}
            />
            <ProjectCard
              title="Moje Notatki"
              tasks={4}
              progress={20}
              isPrivate
              members={["https://i.pravatar.cc/150?u=3"]}
            />
            <ProjectCard
              title="Backend API"
              tasks={24}
              progress={85}
              isPrivate
              members={[
                "https://i.pravatar.cc/150?u=4",
                "https://i.pravatar.cc/150?u=5",
                "https://i.pravatar.cc/150?u=6",
              ]}
            />
          </div>
        </div>
      </div>
    );
  }
}
