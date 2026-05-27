import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import type { Task } from "../../types.ts";

interface SortableTaskProps {
  task: Task;
  onEditTask: (task: Task) => void;
  isOverlay: boolean;
}

function SortableTask({ task, onEditTask, isOverlay }: SortableTaskProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id.toString(),
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging && !isOverlay ? 0 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => onEditTask(task)}
      className={`
        border p-5 rounded-2xl 
         transition-all cursor-pointer group shadow-sm mb-4
        bg-bg dark:bg-dark-bg border-border dark:border-dark-border hover:border-primary dark:hover:border-dark-primary
        ${isDragging ? "z-50 border-primary dark:border-dark-primary" : ""}
      `}
    >
      <h4 className="mb-4">{task.title}</h4>

      <div className="flex justify-between items-center mt-2">
        {/* PRIORITY TAG */}
        <div
          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
          ${
            task.priority === "High"
              ? "bg-red/10 text-red border border-red/20"
              : task.priority === "Medium"
                ? "bg-yellow/10 text-yellow border border-yellow/20"
                : "bg-green/10 text-green border border-green/20"
          }`}
        >
          {task.priority}
        </div>

        {/* DATE */}
        <span className="text-xs font-medium text-muted dark:text-dark-muted">
          {task.due_date
            ? new Date(task.due_date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })
            : "No date"}
        </span>
      </div>
    </div>
  );
}

export { SortableTask };
