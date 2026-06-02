type StatCardProps = {
  title: string;
  value: number;
  type: "total" | "progress" | "completed" | "overdue";
};

const variants = {
  total: {
    color: "text-inherit",
  },
  progress: {
    color: "text-yellow dark:text-dark-yellow",
  },
  completed: {
    color: "text-green dark:text-dark-green",
  },
  overdue: {
    color: "text-red dark:text-dark-red",
  },
};

function StatCard({ title, value, type }: StatCardProps) {
  const variant = variants[type];
  return (
    <div className="rounded-2xl p-5 card">
      <p className="text-sm mb-2">{title}</p>
      <p className={`text-2xl font-semibold ${variant.color}`}>{value}</p>
    </div>
  );
}

export default StatCard;
