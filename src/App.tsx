// App.tsx
import { useState } from "react";
import { Outlet } from "react-router-dom";

// import PreloaderSkeletons from "./layout/PreloaderSkeletons";
import SettingsBar from "./layout/SettingsBar";
import Sidebar from "./layout/Sidebar";
import ScrollToHash from "./router/ScrollToHash"; // ścieżka do komponentu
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
  | { type: "team"; data?: never }
  | { type: null };

function App() {
  const [modal, setModal] = useState<ModalState>({ type: null });

  return (
    <>
      <ScrollToHash />
      <div id="content" className="flex">
        <Sidebar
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
              newProjectModal: () =>
                setModal({
                  type: "project-form",
                  data: undefined,
                }),
            }}
          />
          <TaskModal />
          <WorkspaceModal
            setModal={setModal}
            modal={modal}
            onClose={() => setModal({ type: null })}
          />
          <WorkspaceFormModal
            modal={modal}
            onClose={() => setModal({ type: "workspace" })}
            workspaceToEdit={
              modal.type === "workspace-form" ? modal.data : null
            }
          />
          <ProjectModal
            setModal={setModal}
            modal={modal}
            onClose={() => setModal({ type: null })}
          />
          <ProjectFormModal
            modal={modal}
            onClose={() => setModal({ type: "project" })}
            projectToEdit={modal.type === "project-form" ? modal.data : null}
          />
          {/*appDataLoading && <PreloaderSkeletons />*/}
        </main>
      </div>
    </>
  );
}

export default App;
