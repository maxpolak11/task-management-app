import { Plus } from "lucide-react";
import { useOutletContext } from "react-router-dom";

import { type openTaskModalContext } from "../../context/AppDataProvider";
import Header from "../../layout/Header";
import { columns } from "./KanbanBoard";

export default function EmptyKanban() {
  const { openTaskModal } = useOutletContext<openTaskModalContext>();

  return (
    <div className="">
      {/* HEADER */}
      <Header heading="Kanban Board" />

      {/* COLUMNS GRID */}
      <div className="grid grid-cols-4 items-start">
        {columns.map((col) => (
          <div
            key={col.id}
            className=" flex flex-col gap-4 rounded-lg py-3 px-2 min-h-80 transition-colors"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="font-semibold flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${col.dot}`}></span>
                {col.label}
                <span className="muted text-sm">(0)</span>
              </h3>
            </div>

            {/* Empty Card */}
            <div
              onClick={() => openTaskModal()}
              className="border-2 border-dashed card rounded-2xl h-90 flex flex-col items-center justify-center p-6 transition-colors group cursor-pointer hover:border-primary dark:hover:border-dark-primary"
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-all bg-bg dark:bg-dark-bg group-hover:bg-primary/20">
                <Plus className="group-hover:text-primary" size={24} />
              </div>
              <p className="text-sm text-center">
                No tasks in "{col.label}"<br />
                <span className="text-xs">Click + to add</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
