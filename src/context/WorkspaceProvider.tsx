import { useEffect } from "react";
import { supabase } from "../lib/supabase";
import type { PropsWithChildren } from "react";
import { useState, useContext } from "react";
import { useUser } from "../context/UserContext";
import { createContext } from "react";

interface Workspace {
  id: string;
  name: string;
}

interface WorkspaceContextType {
  workspaces: Workspace[];
  activeWorkspace: Workspace | null;
  setActiveWorkspace: (w: Workspace) => void;
}
const WorkspaceContext = createContext<WorkspaceContextType | null>(null);

export const WorkspaceProvider = ({ children }: PropsWithChildren) => {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [activeWorkspace, setActiveWorkspace] = useState<Workspace | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const { user } = useUser();
  console.log("work provider");

  // if (loading) return null;

  useEffect(() => {
    if (!user) return;
    loadWorkspaces();
  }, [user]);

  const loadWorkspaces = async () => {
    if (!user) return null;

    const { data, error } = await supabase
      .from("workspaces")
      .select("*")
      .eq("owner_id", user.id);

    setWorkspaces(data ?? []);

    if (data) {
      console.log("set workspace to - ", data[0]);
      setActiveWorkspace(data[0]);
    } else {
      console.log(error);
    }

    setLoading(false);
  };

  return (
    <WorkspaceContext.Provider
      value={{
        workspaces,
        activeWorkspace,
        setActiveWorkspace,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => {
  const context = useContext(WorkspaceContext);

  if (!context) {
    throw new Error("useWorkspace must be used within Provider");
  }

  return context;
};
