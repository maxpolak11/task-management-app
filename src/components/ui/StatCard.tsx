type StatCardProps = {
  title: string;
  value: number;
  type: "total" | "progress" | "completed" | "overdue";
};

const variants = {
  total: {
    color: "text-white",
  },
  progress: {
    color: "text-green",
  },
  completed: {
    color: "text-green",
  },
  overdue: {
    color: "text-red",
  },
};

function StatCard({ title, value, type }: StatCardProps) {
  const variant = variants[type];
  return (
    <div className="rounded-lg border border-gray bg-dark-gray p-5">
      <p className="text-sm mb-2">{title}</p>
      <p className={`text-2xl font-semibold ${variant.color}`}>{value}</p>
    </div>
  );
}

export default StatCard;
