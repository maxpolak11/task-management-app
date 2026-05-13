import { NavLink } from "react-router-dom";
import StatCard from "../components/ui/StatCard";
import { Bell, Search, Settings } from "lucide-react";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { EmptyDashboard } from "../components/ui/EmptyStates";

import { STATUS_STYLES } from "../constants/statusStyles";

const chartData = [
  { name: "Jan", tasks: 20 },
  { name: "Feb", tasks: 35 },
  { name: "Mar", tasks: 25 },
  { name: "Apr", tasks: 50 },
  { name: "May", tasks: 45 },
  { name: "Jun", tasks: 70 },
];

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    todo: 0,
    overdue: 0,
  });

  // Get all, completed, in progress, overdue counts
  const fetchStats = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    // Wykonujemy zapytania równolegle (Promise.all) dla wydajności
    const [total, completed, todo, overdue] = await Promise.all([
      supabase
        .from("tasks")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id),
      supabase
        .from("tasks")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .eq("status", "done"),
      supabase
        .from("tasks")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .eq("status", "inprogress"),
      supabase
        .from("tasks")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .lt("due_date", new Date().toISOString())
        .neq("status", "completed"),
    ]);

    setStats({
      total: total.count || 0,
      completed: completed.count || 0,
      todo: todo.count || 0,
      overdue: overdue.count || 0,
    });
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const [recentTasks, setRecentTasks] = useState<any[]>([]);

  const fetchRecentlyUpdated = async () => {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("updated_at", { ascending: false }) // Sortowanie od najnowszych zmian
      .limit(5); // Pobierz tylko 5 rekordów

    if (error) console.error(error);
    else setRecentTasks(data || []);
  };

  useEffect(() => {
    fetchRecentlyUpdated();
  }, []);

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

  if (stats.total === 0) {
    return <EmptyDashboard />;
  } else {
    return (
      <>
        {/* TOPBAR */}
        <div className="flex justify-between items-center">
          <div className="relative w-1/3">
            <Search className="absolute left-3 top-2.5 text-white" size={18} />
            <input
              placeholder="Search tasks..."
              className="bg-dark-gray pl-10 pr-4 py-2 rounded-lg w-full outline-none hover:ring-gray hover:ring-1 focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-dark-gray border border-gray flex items-center justify-center hover:text-primary cursor-pointer transition-colors">
              <Bell size={18} />
            </div>

            <NavLink to="/settings">
              <div className="w-10 h-10 rounded-full bg-dark-gray border border-gray flex items-center justify-center hover:text-primary cursor-pointer transition-colors">
                <Settings size={18} />
              </div>
            </NavLink>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCard title="Total Tasks" value={stats.total} type="total" />
          <StatCard title="In Progress" value={stats.todo} type="progress" />
          <StatCard
            title="Completed"
            value={stats.completed}
            type="completed"
          />
          <StatCard title="Overdue" value={stats.overdue} type="overdue" />
        </div>

        {/* MAIN GRID */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* CHART */}
          <div className="md:col-span-2 bg-dark-gray backdrop-blur rounded-2xl p-6 border border-gray">
            <div className="flex justify-between mb-4">
              <h3 className="text-lg">Tasks Overview</h3>
              <span className="text-sm text-light-gray">This Week</span>
            </div>

            <div className=" w-full h-64 flex-1 min-h-0">
              <ResponsiveContainer width="100%" height={256}>
                <LineChart data={chartData}>
                  <XAxis dataKey="name" stroke="#ffffff" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "none",
                      borderRadius: "10px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="tasks"
                    stroke="#6544f7"
                    strokeWidth={3}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="tasks"
                    stroke="#6544f7"
                    strokeWidth={3}
                    dot={false}
                    style={{ filter: "drop-shadow(0 0 6px #6366f1)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RECENT ACTIVITY */}
          <div className="bg-dark-gray border border-gray rounded-lg p-6">
            <h3 className="text-lg font-medium text-white mb-4">
              Recent Activity
            </h3>
            <div className="space-y-6">
              {" "}
              {/* Zwiększony odstęp dla lepszej czytelności */}
              {recentTasks.map((task) => {
                const style = STATUS_STYLES[task.status] || STATUS_STYLES.todo;

                return (
                  <div
                    key={task.id}
                    className="flex items-start gap-4 group cursor-pointer"
                  >
                    {/* KOLOROWA KROPKA PO LEWEJ */}
                    <div className="mt-1.5">
                      {" "}
                      {/* Margines, żeby kropka była w linii z pierwszym wierszem tekstu */}
                      <div
                        className={`w-2.5 h-2.5 rounded-full ${style.dot} shadow-[0_0_8px_rgba(0,0,0,0.5)]`}
                        style={{
                          boxShadow: `0 0 10px ${style.dot.replace("bg-", "")}`,
                        }} // Subtelny glow w kolorze statusu
                      />
                    </div>

                    {/* TREŚĆ: TYTUŁ + CZAS */}
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-medium text-slate-200 group-hover:text-indigo-400 transition-colors truncate">
                        {task.title}
                      </span>
                      <span className="text-xs text-slate-500 mt-0.5">
                        {formatTimeAgo(task.updated_at)}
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
