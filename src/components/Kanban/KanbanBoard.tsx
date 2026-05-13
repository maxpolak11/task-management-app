// KanbanBoard.tsx
import { STATUS_STYLES } from "../../constants/statusStyles"; // Używamy Twoich stylów!

const KanbanBoard = ({ tasks, onEditTask, onAddTask }: any) => {
  const columns = ["todo", "inprogress", "review", "done"];

  return (
    <div className="">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-medium text-white">Kanban Board</h2>
        <button
          onClick={onAddTask}
          className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg font-medium transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20 text-md cursor-pointer"
        >
          <span className="text-xl">+</span> New Task
        </button>
      </div>

      {/* COLUMNS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 items-start">
        {columns.map((colId) => {
          const columnTasks = tasks.filter((t: any) => t.status === colId);
          const style = STATUS_STYLES[colId];

          return (
            <div
              key={colId}
              className="flex flex-col gap-4 bg-dark-gray border rounded-lg border-gray py-3 px-2"
            >
              {/* COLUMN HEADER */}
              <div className="flex justify-between items-center px-2">
                <h3 className="text-white text-lg font-normal flex items-center gap-1">
                  {style.label}
                  <span className="text-light-gray text-lg font-normal">
                    ({columnTasks.length})
                  </span>
                </h3>
              </div>

              {/* COLUMN BODY */}
              <div className="flex flex-col gap-3">
                {columnTasks.map((task: any) => (
                  <div
                    key={task.id}
                    onClick={() => onEditTask(task)}
                    className="bg-[#161d2b] border border-slate-800 p-5 rounded-2xl hover:border-indigo-500/50 transition-all cursor-pointer group shadow-sm"
                  >
                    <h4 className="text-slate-100 font-medium mb-4 group-hover:text-indigo-300 transition-colors">
                      {task.title}
                    </h4>

                    <div className="flex justify-between items-center mt-2">
                      {/* PRIORITY TAG */}
                      <div
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                        ${
                          task.priority === "High"
                            ? "bg-red-500/10 text-red-500 border border-red-500/20"
                            : task.priority === "Medium"
                              ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                              : "bg-green-500/10 text-green-500 border border-green-500/20"
                        }`}
                      >
                        {task.priority}
                      </div>

                      {/* DATE */}
                      <span className="text-xs text-slate-500 font-medium">
                        {task.due_date
                          ? new Date(task.due_date).toLocaleDateString(
                              "en-US",
                              { month: "short", day: "numeric" },
                            )
                          : "No date"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KanbanBoard;
