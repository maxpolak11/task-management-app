type Props = {
  title: string;
  value: number;
};

function StatCard({ title, value }: Props) {
  return (
    <div>
      <p>{title}</p>
      <h3>{value}</h3>
    </div>
  );
}

export default StatCard;
