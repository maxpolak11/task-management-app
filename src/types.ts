export type Workspace = {
  id: string;
  name: string;
  type: string;
  owner_id?: string;
};

export type Project = {
  id: string;
  name: string;
  description?: string;
  workspace_id: string;
  owner_id: string;
  tasksCount?: number;
  tasksCompleted?: number;
};

export type TaskStatus = "todo" | "inprogress" | "review" | "done";

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  created_at: string;
  priority?: string;
  due_date?: string;
  updated_at?: string;
  assignee?: string;
  workspace_id: string;
  project_id: string;
  user_id: string;
}

export type Membership = {
  workspace_id?: string;
  role: string;
  user_id: string;
  email: string;
  display_name: string;
  avatar_url: string | null;
  invitation_display?: string;
  status?: string;
  invited_by?: string;
};
