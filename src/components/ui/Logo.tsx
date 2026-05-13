export const AppLogo = ({ className = "w-8 h-8" }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      version="1.1"
      id="svg2"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs id="defs2" />
      <path
        d="M 60,10 H 29.96119 C 18.136994,10.05996 9.4749534,14.160452 10,30 v 40 c 0,11.0457 8.9543,20 20,20 H 70 C 81.0457,90 90,81.0457 90,70 V 65 50"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        id="path1"
      />
      <path
        d="M35 50L50 65L85 20"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        id="path2"
      />
    </svg>
  );
};
