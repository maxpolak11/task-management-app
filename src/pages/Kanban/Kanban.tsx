import type { DragEndEvent } from "@dnd-kit/core";
import type { DragStartEvent } from "@dnd-kit/core";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import {
  type openTaskModalContext,
  useAppData,
} from "../../context/AppDataProvider";
import type { Task, TaskStatus } from "../../types.ts";
import EmptyKanban from "./EmptyKanban";
import KanbanBoard from "./KanbanBoard";
import { SortableTask } from "./SortableTask";

// import {
//   arrayMove,
//   SortableContext,
//   sortableKeyboardCoordinates,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable";

const Kanban = () => {
  const { tasks, appDataLoading, updateTask } = useAppData();

  // open task to edit
  const { openTaskModal } = useOutletContext<openTaskModalContext>();
  const handleEditClick = (task: Task) => {
    openTaskModal(task);
  };

  // active task needed for  drag & drop
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  // set drag & drop sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // drag will start after moving mouse 8 pixels
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250, // for touch screens fix
        tolerance: 5,
      },
    }),
  );

  // Drag
  function handleDragStart(event: DragStartEvent) {
    const { active } = event;
    // find and save dragged task as active
    const task = tasks.find((t) => t.id.toString() === active.id);
    setActiveTask(task || null);
  }

  // Drop
  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    // dropped out of boundaries
    if (!over) {
      setActiveTask(null);
      return;
    }

    const taskId = active.id.toString();
    const overId = over.id.toString();
    const containerId = over.data?.current?.sortable?.containerId;

    const targetColumnId = containerId || overId;

    const isColumn = ["todo", "inprogress", "review", "done"].includes(
      targetColumnId,
    );

    let newStatus = "todo";

    if (isColumn) {
      newStatus = targetColumnId;
    } else {
      const overTask = tasks.find((t) => t.id.toString() === targetColumnId);
      if (overTask) newStatus = overTask.status;
    }

    const currentTask = tasks.find((t) => t.id.toString() === taskId);

    if (currentTask && currentTask.status !== newStatus) {
      // OPTIMISTIC UPDATE
      updateTask(Number(taskId), { status: newStatus as TaskStatus });
    }

    setActiveTask(null);
  }

  if (appDataLoading && tasks.length === 0) {
    return;
  }

  if (!tasks || tasks.length === 0) {
    return <EmptyKanban />;
  }

  return (
    <div className="min-h-screen">
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div>
          <KanbanBoard tasks={tasks || []} onEditTask={handleEditClick} />{" "}
        </div>
        <DragOverlay
          dropAnimation={{
            duration: 250,
            easing: "cubic-bezier(0.18, 0.67, 0.6, 1.01)",
          }}
        >
          {activeTask ? (
            <div className="cursor-grabbing uppercase-none select-none w-full h-full">
              <SortableTask task={activeTask} onEditTask={() => {}} isOverlay />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};

export default Kanban;
