import type { Task } from "../../data/mockData";

type Props = {
  task: Task;
};

function KanbanCard({ task }: Props) {
  return (
    <div className="bg-slate-800 p-4 rounded-xl">
      <p>{task.title}</p>
    </div>
  );
}

export default KanbanCard;
