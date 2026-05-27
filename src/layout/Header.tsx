// eslint-disable-next-line react-refresh/only-export-components
export const headerStyles =
  "flex items-center mb-8 border-b border-border dark:border-dark-border mt-2 h-14 pb-6";

export default function Header({
  heading,
  inline,
}: {
  heading: string;
  inline?: boolean;
}) {
  if (inline) {
    return <h2>{heading}</h2>;
  } else {
    return (
      <div className={`${headerStyles}`}>
        <h2>{heading}</h2>
      </div>
    );
  }
}
