import StatCard from "../components/ui/StatCard";
import { stats, recentTasks } from "../data/mockData.ts";

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* STATS */}
      <div className="grid grid-cols-4 gap-6">
        <StatCard title="Total Tasks" value={stats.total} />
        <StatCard title="In Progress" value={stats.inProgress} />
        <StatCard title="Completed" value={stats.completed} />
        <StatCard title="Overdue" value={stats.overdue} />
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-3 gap-6">
        {/* CHART */}
        <div className="col-span-2 bg-slate-800 p-6 rounded-2xl">
          <h3 className="mb-4 font-bold">Tasks Overview</h3>

          <div className="h-40 flex items-end gap-2">
            {[20, 40, 30, 60, 50, 80].map((h, i) => (
              <div
                key={i}
                className="bg-indigo-500 w-6 rounded"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {/* RECENT TASKS */}
        <div className="bg-slate-800 p-6 rounded-2xl">
          <h3 className="mb-4 font-bold">Recent Activity</h3>

          <ul className="space-y-3">
            {recentTasks.map((task) => (
              <li key={task.id} className="text-sm">
                {task.title} –
                <span className="text-slate-400"> {task.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
