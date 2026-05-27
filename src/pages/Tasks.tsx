import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import { STATUS_STYLES } from "../constants/statusStyles";
import {
  type openTaskModalContext,
  useAppData,
} from "../context/AppDataProvider";
import Header from "../layout/Header";
import { EmptyState } from "../ui/EmptyStates";

type Filter = "all" | "todo" | "inprogress" | "review" | "done";

function Tasks() {
  const { tasks, appDataLoading } = useAppData();
  const [filter, setFilter] = useState<Filter>("all");

  const filteredTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  const filterOptions = [
    { id: "all", label: "All" },
    { id: "todo", label: "To Do" },
    { id: "inprogress", label: "In Progress" },
    { id: "review", label: "Review" },
    { id: "done", label: "Done" },
  ];

  // Add / Edit Modal State

  const { openTaskModal } = useOutletContext<openTaskModalContext>();

  if (appDataLoading) {
    return;
  } else if (tasks.length === 0) {
    return (
      <>
        <EmptyState type="tasks" onAction={() => openTaskModal()} />
      </>
    );
  } else {
    return (
      <>
        <Header heading="My Tasks" />
        <div className="gap-6">
          {/* TABS/FILTERS */}
          <div className="flex border-b  mb-6 border-border dark:border-dark-border">
            {filterOptions.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id as Filter)}
                className={`pb-4 px-4 text-sm font-medium transition-all relative cursor-pointer ${
                  filter === f.id
                    ? "text-text dark:text-dark-text"
                    : "text-muted hover:text-text dark:text-dark-muted dark:hover:text-dark-text"
                }`}
              >
                {f.label}
                {filter === f.id && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 rounded-full bg-primary dark:bg-dark-primary" />
                )}
              </button>
            ))}
          </div>

          {/* TABLE HEADER: Column headers */}
          <div
            className={`grid grid-cols-[2fr_1fr_1.5fr_1fr] px-4 py-4 text-sm font-medium border
  rounded-t-xl bg-surface border-border dark:bg-dark-surface dark:border-dark-border
  ${filteredTasks.length > 0 ? "rounded-b-none " : "rounded-b-xl"}
`}
          >
            <div>Task</div>
            <div className="text-center">Priority</div>
            <div className="text-center">Due Date</div>
            <div className="text-center">Status</div>
          </div>

          {/* Task List */}
          <div className="">
            {filteredTasks.map((task, index) => (
              <div
                key={task.id}
                onClick={() => openTaskModal(task)}
                className={`
        grid grid-cols-[2fr_1fr_1.5fr_1fr] items-center px-4 py-4 
        transition-colors group
        border-x cursor-pointer border-border bg-surface dark:border-dark-border dark:bg-dark-surface hover:bg-bg dark:hover:bg-dark-bg
        ${index === filteredTasks.length - 1 ? "rounded-b-lg border-b" : "border-b border-gray"}
      `}
              >
                {/* Task Title */}
                <div className="text-sm">{task.title}</div>

                {/* Priority */}
                <div
                  className={`text-center text-sm ${
                    task.priority === "High"
                      ? "red-text"
                      : task.priority === "Medium"
                        ? "yellow-text"
                        : "green-text"
                  }`}
                >
                  {task.priority}
                </div>

                {/* Due Date */}
                <div className="text-center text-sm">
                  {task.due_date && (
                    <span>
                      {new Date(task.due_date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  )}
                </div>

                {/* Status as badge (pill) */}
                <div className="flex justify-center">
                  {(() => {
                    const style =
                      STATUS_STYLES[task.status] || STATUS_STYLES.todo;
                    return (
                      <span
                        className={`flex text-sm items-center gap-2 px-3 py-1 rounded-lg border ${style.text} w-fit`}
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

          {/* Pagination - for later */}
          <div className="flex justify-between items-center pt-4 px-4 text-sm">
            <div>
              Showing 1 to {filteredTasks.length} of {tasks.length} tasks
            </div>
            {/*}
            <div className="flex gap-2">
              <button className="p-2 hover:text-primary dark:hover:text-dark-primary">
                &lt;
              </button>
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    page === 1
                      ? "bg-primary text-white"
                      : "hover:bg-text hover:text-bg dark:hover:bg-dark-text dark:hover:text-dark-bg"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className="p-2 hover:text-primary dark:hover:text-dark-primary">
                &gt;
              </button>
            </div>
            {*/}
          </div>
        </div>
      </>
    );
  }
}

export default Tasks;
