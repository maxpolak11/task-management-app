import { useLocation } from "react-router-dom";

const PreloaderSkeletons = () => {
  const location = useLocation();

  // Check actual location
  switch (location.pathname) {
    case "/":
      return <DashboardSkeleton />; // Twój komponent szkieletu dla zadań
    case "/tasks":
      return <TasksSkeleton />; // Szablon dla profilu
    case "/projects":
      return <ProjectsSkeleton />;
    case "/kanban":
      return <KanbanSkeleton />;
    case "/calendar":
      return <CalendarSkeleton />;
    case "/Team":
      return <TeamSkeleton />;
    default:
      return <DashboardSkeleton />;
  }
};

const TeamSkeleton = () => {
  return (
    <div className="flex-1 space-y-6 pt-25">
      <div className="">
        <Skeleton className="h-100 rounded-2xl" />
      </div>
    </div>
  );
};

const CalendarSkeleton = () => {
  return (
    <div className="flex-1 space-y-6 pt-25">
      <div className="">
        <Skeleton className="h-100 rounded-2xl" />
      </div>
    </div>
  );
};

const KanbanSkeleton = () => {
  return (
    <div className="flex-1 space-y-6 pt-24">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-100 rounded-2xl" />
        ))}
      </div>
    </div>
  );
};

const ProjectsSkeleton = () => {
  return (
    <div className="flex-1 space-y-6 pt-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-75 rounded-2xl" />
        ))}
      </div>
    </div>
  );
};

const TasksSkeleton = () => {
  return (
    <div className="flex-1 space-y-6 pt-39.5">
      {/* Tasks */}
      <div className="">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton
            key={i}
            className={`xl:col-span-2 h-13
      ${i === 0 ? "rounded-t-xl" : ""} 
      ${i === 3 ? "rounded-b-xl" : ""}
    `}
          />
        ))}
      </div>
    </div>
  );
};

const DashboardSkeleton = () => {
  return (
    <div className="flex-1 space-y-6 pt-22">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-2xl" />
        ))}
      </div>

      <div className="">
        <Skeleton className="xl:col-span-2 h-80 rounded-xl" />
      </div>
    </div>
  );
};

function Skeleton({ className = "" }) {
  return (
    <div
      className={`
        relative overflow-hidden
        bg-bg/2
        dark:bg-dark-bg/3
        border border-border dark:border-dark-border
        ${className}
      `}
    >
      <div
        className="
          absolute inset-0
          animate-shimmer
          bg-linear-to-r
          from-transparent
          via-black/5
          dark:via-white/5
          to-transparent
        "
        style={{
          width: "50%",
        }}
      />
    </div>
  );
}

export default PreloaderSkeletons;
