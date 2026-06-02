import { BarChart2, ClipboardList, Users } from "lucide-react";

import Button from "./Button";

interface EmptyStateProps {
  type: "tasks" | "team" | "dashboard";
  onAction: () => void;
}

export const EmptyState = ({ type, onAction }: EmptyStateProps) => {
  const configs = {
    dashboard: {
      title: "Your dashboard is ready",
      description:
        "Project statistics will appear here. Take the first step by creating a task or inviting team members.",
      icon: <BarChart2 className="text-primary" size={40} />,
      buttonText: "Get Started",
    },
    tasks: {
      title: "The list is empty.",
      description:
        "Start by adding your first task to keep everything organized.",
      icon: <ClipboardList className="text-primary" size={40} />,
      buttonText: "Add New Task",
    },
    team: {
      title: "Where is your team?",
      description:
        "Collaboration is key to success. Invite the people you work with to assign tasks to them.",
      icon: <Users className="text-primary" size={40} />,
      buttonText: "Invite Members",
    },
  };

  const config = configs[type] || configs.tasks;

  return (
    <div className="h-full items-center flex">
      <div className="p-8 text-center card empty m-auto flex flex-col items-center">
        {/* Ikona w okręgu z poświatą */}
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_bg-primary/10]">
          {config.icon}
        </div>

        <h3 className="text-xl font-bold mb-2">{config.title}</h3>
        <p className="muted max-w-sm mb-8 leading-relaxed">
          {config.description}
        </p>

        <Button
          variant="primary"
          onClick={onAction}
          plusIcon
          text={config.buttonText}
        />
      </div>
    </div>
  );
};
