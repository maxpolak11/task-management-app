import type { Task } from "../../data/mockData";
import KanbanCard from "./KanbanCard";

type Props = {
  title: string;
  tasks: Task[];
};

function KanbanColumn({ title, tasks }: Props) {
  return (
    <div className="bg-slate-900 p-4 rounded-2xl w-full">
      <h3 className="mb-4 font-bold">{title}</h3>

      <div className="space-y-3">
        {tasks.map((task) => (
          <KanbanCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}

export default KanbanColumn;
