import {
  CalendarDays,
  ChevronRight,
  ClipboardList,
  Folder,
  House,
  KanbanSquare,
  UserCog,
  Users,
} from "lucide-react";
import { NavLink, type NavLinkRenderProps } from "react-router-dom";

import { useWorkspaces } from "../hooks/useWorkspaces";
import { useUIStore } from "../store/useUIStore";
import Button from "../ui/Button";
import { AppLogo } from "./Logo";

const getLinkClass = ({ isActive }: NavLinkRenderProps) =>
  `flex items-center gap-3 w-full px-4 py-2.5 rounded-lg transition-all ${
    isActive ? "dark:bg-primary bg-primary text-white" : "hover:text-primary"
  }`;

interface SidebarProps {
  openWorkspaceModal: () => void;
}

function Sidebar({ openWorkspaceModal }: SidebarProps) {
  const openTaskModal = useUIStore((s) => s.openTaskModal);
  const { workspaces } = useWorkspaces();
  const activeWorkspaceId = useUIStore((state) => state.activeWorkspaceId);
  const activeWorkspace = workspaces.find((p) => p.id === activeWorkspaceId);

  return (
    <>
      <aside className="w-64 px-6 py-7 dark:bg-dark-surface bg-surface hidden md:flex flex-col">
        <NavLink to="/">
          <h2 className="flex items-center text-3xl font-bold mb-4 tracking-wider">
            <AppLogo className="inline-block w-10 mr-4 text-primary dark:text-dark-primary" />
            Fluxio
            <span className="text-primary dark:text-dark-primary font-bold">
              .
            </span>
          </h2>
        </NavLink>

        <nav className="text-sm text-dark text-left space-y-0.5">
          {/* Workspace Switcher Component */}
          <div className="py-6 mb-2">
            <button
              onClick={() => openWorkspaceModal()}
              className="flex items-center gap-3 w-full p-2 rounded-xl transition-all group text-left cursor-pointer border-2 card hover:border-primary dark:hover:border-dark-primary"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white bg-primary dark:bg-dark-primary">
                P
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-xs font-medium tracking-wider muted">
                  Workspace
                </span>
                <span className="text-sm font-semibold">
                  {activeWorkspace?.name || "Loading..."}
                </span>
              </div>
              <ChevronRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>

          {/* New Task Button */}
          <div className="mb-7 w-full">
            <Button
              variant="primaryTransparent"
              text="New Task"
              plusIcon
              onClick={() => openTaskModal()}
              className="w-full py-2.5"
            />
            <div className="mt-7 border-b border-border dark:border-dark-border"></div>
          </div>

          {/* Navigational links */}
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
            <CalendarDays size={18} />
            <span>Calendar</span>
          </NavLink>
          <NavLink to="/team" className={getLinkClass}>
            <Users size={18} />
            <span>Team</span>
          </NavLink>
          <NavLink to="/profile" className={getLinkClass}>
            <UserCog size={18} />
            <span>Profile</span>
          </NavLink>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
