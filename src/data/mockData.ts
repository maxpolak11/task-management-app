export const stats = {
  total: 24,
  inProgress: 8,
  completed: 12,
  overdue: 4,
};

export const recentTasks = [
  { id: 1, title: "Design landing page", status: "done" },
  { id: 2, title: "API integration", status: "in progress" },
  { id: 3, title: "Fix bugs", status: "todo" },
];

export type Task = {
  id: number;
  title: string;
  status: "todo" | "inprogress" | "done";
};

export const tasks: Task[] = [
  { id: 1, title: "Landing page", status: "todo" },
  { id: 2, title: "API integration", status: "inprogress" },
  { id: 3, title: "Fix bugs", status: "done" },
];
