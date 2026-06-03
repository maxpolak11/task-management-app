import { supabase } from "../lib/supabase";
import {
  type Membership,
  type Project,
  type Task,
  type Workspace,
} from "../types.ts";

export const api = {
  // --- Workspaces ---
  getWorkspaces: (id: string) =>
    supabase.from("workspaces").select("*").eq("owner_id", id),
  addWorkspace: (data: Partial<Workspace>) =>
    supabase.from("workspaces").insert(data).select().single(),
  updateWorkspace: (id: string, data: Partial<Workspace>) =>
    supabase.from("workspaces").update(data).eq("id", id).select().single(),
  deleteWorkspace: (id: string) =>
    supabase.from("workspaces").delete().eq("id", id),

  // --- Memberships ---
  getMemberships: (workspaceId: string) =>
    supabase
      .from("memberships")
      .select(
        `
      role,
      profile:profiles!memberships_user_id_fkey (
        user_id:id,
        email,
        display_name,
        avatar_url
      )
    `,
      )
      .eq("workspace_id", workspaceId)
      .eq("status", "accepted"),
  addMemberships: (data: Partial<Membership>) =>
    supabase.from("memberships").insert(data).select().single(),
  checkUserExists: (emailOrUsername: string) =>
    supabase
      .from("profiles")
      .select("id")
      .or(`display_name.eq.${emailOrUsername},email.eq.${emailOrUsername}`)
      .maybeSingle(),
  sendInvitation: (data: Partial<Membership>) =>
    supabase.from("memberships").upsert(data).select().single(),

  // --- Projects ---
  getProjects: (id: string) =>
    supabase.from("projects").select("*").eq("workspace_id", id),
  addProject: (data: Partial<Project>) =>
    supabase.from("projects").insert(data).select().single(),
  updateProject: (id: string, data: Partial<Project>) =>
    supabase.from("projects").update(data).eq("id", id).select().single(),
  deleteProject: (id: string) =>
    supabase.from("projects").delete().eq("id", id),

  // --- Tasks ---
  getTasks: (userId: string, workspaceId: string, projectId: string) =>
    supabase
      .from("tasks")
      .select("*")
      .order("updated_at", { ascending: false })
      .eq("workspace_id", workspaceId)
      .eq("project_id", projectId)
      .eq("user_id", userId),
  addTask: (data: Partial<Task>) =>
    supabase.from("tasks").insert(data).select().single(),
  updateTask: (id: number, data: Partial<Task>) =>
    supabase.from("tasks").update(data).eq("id", id),
  deleteTask: (id: number) => supabase.from("tasks").delete().eq("id", id),
};
