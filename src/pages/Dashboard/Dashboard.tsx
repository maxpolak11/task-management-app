import { Search } from "lucide-react";
import { useMemo } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

import { STATUS_STYLES } from "../../constants/statusStyles";
import { useAppData } from "../../context/AppDataProvider";
import CustomTooltip from "./CustomTooltip";
import EmptyDashboard from "./EmptyDashboard";
import StatCard from "./StatCard";

const chartData = [
  { name: "Jan", tasks: 20 },
  { name: "Feb", tasks: 35 },
  { name: "Mar", tasks: 25 },
  { name: "Apr", tasks: 50 },
  { name: "May", tasks: 45 },
  { name: "Jun", tasks: 70 },
];

export default function Dashboard() {
  const { tasks, appDataLoading } = useAppData();

  // Get all, completed, in progress, overdue counts
  const recentTasks = useMemo(() => {
    return [...tasks]
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      )
      .slice(0, 5);
  }, [tasks]);

  const completedTasks = useMemo(() => {
    return tasks.filter((task) => task.status === "done");
  }, [tasks]);

  const overdueTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (!task.due_date) return false;

      return new Date(task.due_date) < new Date() && task.status !== "done";
    });
  }, [tasks]);

  // Format time ago - on Recent Activity
  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const updated = new Date(dateString);
    const diffInSeconds = Math.floor(
      (now.getTime() - updated.getTime()) / 1000,
    );

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600)
      return `${Math.floor(diffInSeconds / 60)} min ago`;
    if (diffInSeconds < 86400)
      return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return updated.toLocaleDateString(); // Dla starszych niż 24h pokaże datę
  };

  if (appDataLoading) {
    return;
  } else if (tasks.length === 0) {
    return <EmptyDashboard />;
  } else {
    return (
      <>
        {/* TOPBAR */}
        <div className="flex space-x-6 items-center border-b border-border dark:border-dark-border pb-6">
          <div className="relative w-1/3">
            <Search className="absolute left-3 top-2.5" size={18} />
            <input
              placeholder="Search tasks..."
              className=" pl-10 pr-4 py-2 rounded-lg w-full outline-none text-md card hover:ring-primary dark:hover:ring-dark-primary hover:ring-1 focus:ring-1 focus:ring-primary dark:focus:ring-dark-primary"
            />
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCard
            title="Total Tasks"
            // value={45 + 96 + 12}
            value={tasks.length}
            type="total"
          />
          <StatCard
            title="In Progress"
            // value={45}
            value={tasks.length - completedTasks.length}
            type="progress"
          />
          <StatCard
            title="Completed"
            // value={96}
            value={completedTasks.length}
            type="completed"
          />
          <StatCard
            title="Overdue"
            // value={12}
            value={overdueTasks.length}
            type="overdue"
          />
        </div>

        {/* MAIN GRID */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* CHART */}
          <div className="md:col-span-2  backdrop-blur rounded-2xl p-6 border card">
            <div className="flex justify-between mb-4">
              <h3>Tasks Overview</h3>
              <span className="text-sm text-light-gray">This Week</span>
            </div>

            <div className="w-full h-64 flex-1 min-h-0">
              <ResponsiveContainer width="100%" height={256}>
                <LineChart data={chartData}>
                  <XAxis dataKey="name" stroke="currentColor" />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="tasks"
                    stroke="currentColor"
                    strokeWidth={3}
                    dot={false}
                    style={{ filter: "drop-shadow(0 0 6px #6366f1)" }}
                    className="text-primary dark:text-dark-primary drop-shadow-[0_0_6px_var(--primary)] dark:drop-shadow-[0_0_6px_var(--dark-primary)]"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RECENT ACTIVITY */}
          <div className="border rounded-2xl p-6 card">
            <h3 className="mb-4">Recent Activity</h3>
            <div className="space-y-6">
              {recentTasks.map((task) => {
                const style = STATUS_STYLES[task.status] || STATUS_STYLES.todo;

                return (
                  <div
                    key={task.id}
                    className="flex items-start gap-4 group cursor-pointer"
                  >
                    <div className="mt-1.5">
                      <div
                        className={`w-2.5 h-2.5 rounded-full ${style.dot}`}
                      />
                    </div>

                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-medium transition-colors truncate group-hover:text-primary dark:group-hover:text-dark-primary">
                        {task.title}
                      </span>
                      <span className="text-xs mt-0.5">
                        {formatTimeAgo(task.updated_at || "")}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </>
    );
  }
}
