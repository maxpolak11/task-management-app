import { useAuth } from "../../context/AuthContext"; // Przy okazji dodaj wylogowanie
import {
  KanbanSquare,
  Calendar,
  Settings,
  House,
  Users,
  ClipboardList,
  ChevronRight,
  Folder,
} from "lucide-react";
import { NavLink, type NavLinkRenderProps } from "react-router-dom";
import { AppLogo } from "../ui/Logo";
import { UserIcon } from "../ui/UserIcon";
import { useUser } from "../../context/UserContext";
import { useState, useEffect } from "react";
import { WorkspaceModal } from "../ui/WorkspaceModal";
import { supabase } from "../../lib/supabase";
import { useWorkspace } from "../../context/WorkspaceProvider";

const getLinkClass = ({ isActive }: NavLinkRenderProps) =>
  `flex items-center gap-3 w-full px-4 py-2.5 rounded-lg transition-all ${
    isActive ? "bg-primary text-white" : "hover:text-white"
  }`;

function Sidebar() {
  interface Workspace {
    id: string;
    name: string;
  }

  const { workspaces, activeWorkspace } = useWorkspace();

  const { signOut } = useAuth();
  const { user } = useUser();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  return (
    <aside className="w-64 px-6 pt-6 pb-5 dark:bg-dark-gray bg-white hidden md:flex flex-col rounded-l-lg">
      <h2 className="text-3xl font-bold mb-6 tracking-wider">
        <AppLogo className="inline-block w-10 mr-4 text-primary" />
        Fluxio<span className="text-primary font-bold">.</span>
      </h2>

      <nav className="text-sm text-light-gray text-left space-y-0.5 mb-10">
        {/* Workspace Switcher Component */}
        <div className="py-6">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-3 w-full p-2 rounded-xl bg-gray hover:bg-gray/70 border-2 border-light-gray/20 transition-all group text-left cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-primary/20">
              P
            </div>
            <div className="flex flex-col flex-1">
              <span className="text-xs text-gray-400 font-medium tracking-wider">
                Workspace
              </span>
              <span className="text-sm font-semibold text-white">
                {activeWorkspace?.name || "Loading..."}
              </span>
            </div>
            <ChevronRight
              size={16}
              className="text-light-gray/60 group-hover:translate-x-1 transition-transform"
            />
          </button>

          {/* Modal wyrenderowany "poza" normalnym flow */}
          <WorkspaceModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        </div>
        <NavLink to="/" className={getLinkClass}>
          <House size={18} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/tasks" className={getLinkClass}>
          <ClipboardList size={18} />
          <span>Tasks</span>
        </NavLink>
        <NavLink to="/projects" className={getLinkClass}>
          <Folder size={18} />
          <span>Projects</span>
        </NavLink>
        <NavLink to="/kanban" className={getLinkClass}>
          <KanbanSquare size={18} />
          <span>Kanban Board</span>
        </NavLink>
        <NavLink to="/calendar" className={getLinkClass}>
          <Calendar size={18} />
          <span>Calendar</span>
        </NavLink>
        <NavLink to="/team" className={getLinkClass}>
          <Users size={18} />
          <span>Team</span>
        </NavLink>
        <NavLink to="/settings" className={getLinkClass}>
          <Settings size={18} />
          <span>Settings</span>
        </NavLink>
      </nav>
      <div className="mt-auto -mx-6 px-6 pt-4 text-white border-t border-gray">
        <div className="flex items-center gap-3">
          <div>
            <UserIcon className="text-primary w-10 h-10" />
          </div>
          <div>
            <p>{user?.display_name}</p>
            <p className="text-xs text-light-gray">{user?.email}</p>
          </div>
        </div>
        {/* Przycisk wylogowania - warto go tu mieć */}
        <button
          onClick={() => signOut()}
          className="text-xs pl-13 mt-1 text-red cursor-pointer w-full rounded-xl transition-colors text-left block"
        >
          Wyloguj się
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
