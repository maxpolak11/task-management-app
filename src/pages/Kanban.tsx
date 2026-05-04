import { tasks } from "../data/mockData";
import KanbanColumn from "../components/Kanban/KanbanColumn";

function Kanban() {
  const todo = tasks.filter((t) => t.status === "todo");
  const inProgress = tasks.filter((t) => t.status === "inprogress");
  const done = tasks.filter((t) => t.status === "done");

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Kanban Board</h2>

      <div className="grid grid-cols-3 gap-6">
        <KanbanColumn title="To Do" tasks={todo} />
        <KanbanColumn title="In Progress" tasks={inProgress} />
        <KanbanColumn title="Done" tasks={done} />
      </div>
    </div>
  );
}

export default Kanban;
