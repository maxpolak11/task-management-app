import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useMemo } from "react";

import { STATUS_STYLES } from "../../constants/statusStyles"; // Używamy Twoich stylów!
import Header from "../../layout/Header.tsx";
import type { Task, TaskStatus } from "../../types.ts";
import { SortableTask } from "./SortableTask.tsx";

// eslint-disable-next-line react-refresh/only-export-components
export const columns = [
  { id: "todo", label: "To Do", dot: "bg-primary dark:bg-dark-primary" },
  {
    id: "inprogress",
    label: "In progress",
    dot: "bg-blue dark:bg-dark-blue",
  },
  { id: "review", label: "Review", dot: "bg-yellow dark:bg-dark-yellow" },
  { id: "done", label: "Done", dot: "bg-green dark:bg-dark-green" },
];

const KanbanBoard = ({
  tasks,
  onEditTask,
}: {
  tasks: Task[];
  onEditTask: (task: Task) => void;
}) => {
  return (
    <div className="">
      {/* HEADER */}
      <Header heading="Kanban Board" />

      {/* COLUMNS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 items-start">
        {columns.map((column) => {
          const grouped = useMemo(() => {
            return {
              todo: tasks.filter((t) => t.status === "todo"),
              inprogress: tasks.filter((t) => t.status === "inprogress"),
              review: tasks.filter((t) => t.status === "review"),
              done: tasks.filter((t) => t.status === "done"),
            };
          }, [tasks]);

          const columnTasks = grouped[column.id as TaskStatus];

          const style = STATUS_STYLES[column.id];

          const { setNodeRef, isOver } = useDroppable({
            id: column.id, // Tu przekazujesz np. 'todo', 'inprogress'
          });

          return (
            <div
              key={column.id}
              ref={setNodeRef}
              // Jeśli najeżdżasz taskiem nad tę kolumnę, zmieni ona tło na czerwone/zielone
              className={`flex flex-col gap-4 border rounded-lg py-3 px-2 min-h-100 transition-colors card ${
                isOver
                  ? "bg-green/20 border border-green"
                  : "bg-surface dark:bg-dark-surface"
              }`}
            >
              {/* COLUMN HEADER */}
              <div className="flex justify-between items-center px-2">
                <h3 className="flex items-center gap-1">
                  {style.label}
                  <span className="muted">({columnTasks.length})</span>
                </h3>
              </div>

              {/* COLUMN BODY */}
              <div className="flex flex-col gap-3">
                {/* Pamiętaj o SortableContext wokół mapowania! */}
                <SortableContext
                  id={column.id}
                  items={columnTasks.map((t: Task) => t.id.toString())}
                  strategy={verticalListSortingStrategy}
                >
                  {columnTasks.map((task: Task) => (
                    <SortableTask
                      key={task.id.toString()}
                      task={task}
                      onEditTask={onEditTask}
                      isOverlay={false}
                    />
                  ))}
                </SortableContext>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KanbanBoard;
