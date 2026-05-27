// App.tsx
import { useState } from "react";
import { Outlet } from "react-router-dom";

import { useAppData } from "./context/AppDataProvider";
import PreloaderSkeletons from "./layout/PreloaderSkeletons";
import SettingsBar from "./layout/SettingsBar";
import Sidebar from "./layout/Sidebar";
import { type Project, type Task, type Workspace } from "./types.ts";
import ProjectFormModal from "./ui/modals/ProjectFormModal";
import { ProjectModal } from "./ui/modals/ProjectModal";
import TaskModal from "./ui/modals/TaskModal";
import WorkspaceFormModal from "./ui/modals/WorkspaceFormModal";
import { WorkspaceModal } from "./ui/modals/WorkspaceModal";

export type ModalState =
  | { type: "workspace"; data?: never }
  | { type: "workspace-form"; data?: Workspace }
  | { type: "task"; data?: Task }
  | { type: "project"; data?: Project }
  | { type: "project-form"; data?: Project }
  | { type: null };

function App() {
  const { appDataLoading } = useAppData();
  const [modal, setModal] = useState<ModalState>({ type: null });

  return (
    <div id="content" className="flex">
      <Sidebar
        openTaskModal={() =>
          setModal({
            type: "task",
          })
        }
        openWorkspaceModal={() =>
          setModal({
            type: "workspace",
          })
        }
      />
      <main className="flex-col flex-1 p-6 space-y-6 relative">
        <SettingsBar setModal={setModal} />
        <Outlet
          context={{
            openTaskModal: (task: Task) =>
              setModal({
                type: "task",
                data: task,
              }),
          }}
        />
        <TaskModal
          modal={modal.type}
          onClose={() => setModal({ type: null })}
          taskToEdit={modal.type === "task" ? modal.data : null}
        />
        <WorkspaceModal
          setModal={setModal}
          modal={modal.type}
          onClose={() => setModal({ type: null })}
        />
        <WorkspaceFormModal
          modal={modal.type}
          onClose={() => setModal({ type: "workspace" })}
          workspaceToEdit={modal.type === "workspace-form" ? modal.data : null}
        />
        <ProjectModal
          setModal={setModal}
          modal={modal.type}
          onClose={() => setModal({ type: null })}
        />
        <ProjectFormModal
          modal={modal.type}
          onClose={() => setModal({ type: "project" })}
          projectToEdit={modal.type === "project-form" ? modal.data : null}
        />
        {appDataLoading && <PreloaderSkeletons />}
      </main>
    </div>
  );
}

export default App;
