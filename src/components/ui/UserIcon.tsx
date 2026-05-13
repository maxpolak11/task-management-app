export const UserIcon = ({
  className = "w-10 h-10",
}: {
  className?: string;
}) => {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Tło - koło, które bierze kolor z klasy Tailwind (np. text-purple-600) */}
      <circle cx="50" cy="50" r="50" fill="currentColor" />

      {/* Postać - Głowa (zawsze biała) */}
      <circle cx="50" cy="40" r="15" fill="white" />

      {/* Postać - Ramiona (zawsze białe) */}
      <path
        d="M25 75C25 66.7157 31.7157 60 40 60H60C68.2843 60 75 66.7157 75 75V80H25V75Z"
        fill="white"
      />
    </svg>
  );
};
