import { api } from "./supabaseService";

export async function bootstrapUser(userId: string) {
  const nw = {
    name: "Personal",
    owner_id: userId,
    type: "personal",
  };

  // 1. workspace
  const { data: workspace, error: wsError } = await api.addWorkspace(nw);

  if (wsError || !workspace) {
    console.error("Workspace create failed:", wsError);
    return null;
  }

  // 2. project
  const { data: project, error: projectError } = await api.addProject({
    name: "General",
    workspace_id: workspace.id,
    owner_id: userId,
  });

  if (projectError || !project) {
    console.error("Project create failed:", projectError);
    return null;
  }

  // 3. membership
  const { error: membershipError } = await api.addMemberships({
    workspace_id: workspace.id,
    user_id: userId,
    role: "owner",
    status: "accepted",
  });

  if (membershipError) {
    console.error(
      "Membership create failed:",
      membershipError,
      workspace.id,
      userId,
    );
  }

  return {
    workspace,
    project,
  };
}
