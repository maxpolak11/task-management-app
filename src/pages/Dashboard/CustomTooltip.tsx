import type { TooltipProps } from "recharts";

type CustomTooltipProps = TooltipProps<number, string> & {
  payload?: {
    name?: string;
    value?: number | string;
    dataKey?: string;
    color?: string;
  }[];
  label?: string;
};

export default function CustomTooltip({
  active,
  payload,
  label,
}: CustomTooltipProps) {
  if (!active || !payload?.length) return null;

  return (
    <div className="card p-3 rounded-xl shadow-lg text-sm">
      <p className="font-semibold mb-1">{label}</p>

      {payload.map((item, index) => (
        <p key={index} className="text-muted">
          {item.name}: <span className="">{item.value}</span>
        </p>
      ))}
    </div>
  );
}
