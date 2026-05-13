import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import TaskModal from "../components/ui/TaskModal";
import { STATUS_STYLES } from "../constants/statusStyles";
import { EmptyState } from "../components/ui/EmptyStates";

function Tasks() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<
    "all" | "todo" | "inprogress" | "review" | "done"
  >("all");
  const { tasks } = useTasks();

  interface Workspace {
    id: string;
    name: string;
  }

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [activeWorkspace] = useState<Workspace>();

  const filteredTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  // Filtry zgodne z obrazkiem
  const filterOptions = [
    { id: "all", label: "All" },
    { id: "todo", label: "To Do" },
    { id: "inprogress", label: "In Progress" },
    { id: "review", label: "Review" },
    { id: "done", label: "Done" },
  ];

  // Add / Edit Modal State
  const [modalData, setModalData] = useState<{ open: boolean; task: any }>({
    open: false,
    task: null,
  });

  if (tasks.length === 0) {
    return <EmptyState type="tasks" onAction={() => setIsModalOpen(true)} />;
  } else {
    return (
      <>
        {/* HEADER: Tytuł i przycisk obok siebie */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-medium text-white">My Tasks</h2>
          <button
            onClick={() => setModalData({ open: true, task: null })}
            className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg font-medium transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20 text-md cursor-pointer"
          >
            <span className="text-xl">+</span> New Task
          </button>
        </div>
        <div className="gap-6">
          {/* TABS/FILTERS: Stylizowane na linki z linią */}
          <div className="flex border-b border-dark-gray mb-6">
            {filterOptions.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id as any)}
                className={`pb-4 px-4 text-sm font-medium transition-all relative cursor-pointer ${
                  filter === f.id
                    ? "text-white"
                    : "text-light-gray hover:text-white"
                }`}
              >
                {f.label}
                {filter === f.id && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* TABLE HEADER: Nagłówki kolumn */}
          <div
            className={`grid grid-cols-[2fr_1fr_1.5fr_1fr] px-4 py-4 text-sm font-medium bg-dark-gray border border-dark-gray
  rounded-t-xl 
  ${filteredTasks.length > 0 ? "rounded-b-none " : "rounded-b-xl"}
`}
          >
            <div>Task</div>
            <div className="text-center">Priority</div>
            <div className="text-center">Due Date</div>
            <div className="text-center">Status</div>
          </div>

          {/* LISTA ZADAŃ */}
          <div className="">
            {filteredTasks.map((task, index) => (
              <div
                key={task.id}
                onClick={() => setModalData({ open: true, task: task })}
                className={`
        grid grid-cols-[2fr_1fr_1.5fr_1fr] items-center px-4 py-4 
        hover:bg-dark-gray/900 transition-colors group
        border-x border-gray bg-dark-gray cursor-pointer
        ${index === filteredTasks.length - 1 ? "rounded-b-lg border-b" : "border-b border-gray"}
      `}
              >
                {/* Nazwa Taska */}
                <div className="text-white font-normal text-sm">
                  {task.title}
                </div>

                {/* Priorytet z kolorem */}
                <div
                  className={`text-center text-sm font-normal ${
                    task.priority === "High"
                      ? "text-red"
                      : task.priority === "Medium"
                        ? "text-yellow"
                        : "text-green"
                  }`}
                >
                  {task.priority}
                </div>

                {/* Data */}
                <div className="text-center text-sm text-white">
                  {new Date(task.due_date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>

                {/* Status jako badge (pill) */}
                <div className="flex justify-center">
                  {(() => {
                    const style =
                      STATUS_STYLES[task.status] || STATUS_STYLES.todo;
                    return (
                      <span
                        className={`flex text-sm items-center gap-2 px-3 py-1 rounded-lg border bg-gray border-gray ${style.text} w-fit`}
                      >
                        {/* Tekst statusu */}
                        {style.label}
                      </span>
                    );
                  })()}
                </div>
              </div>
            ))}
          </div>

          {/* PAGINACJA: Na dole strony */}
          <div className="flex justify-between items-center pt-6 px-4 text-sm text-light-gray">
            <div>
              Showing 1 to {filteredTasks.length} of {tasks.length} tasks
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:text-white">&lt;</button>
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    page === 1
                      ? "bg-indigo-600 text-white"
                      : "hover:bg-slate-800"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className="p-2 hover:text-white">&gt;</button>
            </div>
          </div>
        </div>
        {modalData.open && (
          <TaskModal
            taskToEdit={modalData.task}
            onClose={() => setModalData({ open: false, task: null })}
            isOpen={isTaskModalOpen}
            workspaceId={activeWorkspace?.id}
          />
        )}
      </>
    );
  }
}

export default Tasks;
