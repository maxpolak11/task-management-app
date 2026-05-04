import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 bg-slate-800 p-4">
      <h1 className="text-xl font-bold mb-6">Task Manager</h1>

      <nav className="flex flex-col gap-3">
        <Link to="/" className="hover:text-indigo-400">
          Dashboard
        </Link>
        <Link to="/tasks" className="hover:text-indigo-400">
          My Tasks
        </Link>
        <Link to="/kanban" className="hover:text-indigo-400">
          Kanban
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
