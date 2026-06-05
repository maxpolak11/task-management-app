import { useEffect, useState } from "react";

import { api } from "../services/supabaseService";
import { type Membership } from "../types";

export function useMemberships(
  workspaceId: string | null,
  userId: string | null,
) {
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [invitationsFromMe, setInvitationsFromMe] = useState<Membership[]>([]);
  const [invitationsToMe, setInvitationsToMe] = useState<Membership[]>([]);

  // Load Invitations
  const loadInvitations = async (userId: string) => {
    if (!userId) return;

    // 1. Invitations To Me
    const { data: toMeData, error: toMeError } =
      await api.getInvitationsToMe(userId);
    if (toMeError) {
      console.log("loadMemberships getInvitationsFromMe error: ", toMeError);
    }

    const formattedInvitationsToMe =
      toMeData?.map((m) => {
        const profile = Array.isArray(m.invited_by_profile)
          ? m.invited_by_profile[0]
          : m.invited_by_profile;

        return {
          user_id: profile.id,
          email: profile.email,
          display_name: profile.display_name,
          avatar_url: profile.avatar_url,
          joined_at: m.joined_at,
          invited_by: m.invited_by,
          status: m.status,
        };
      }) ?? [];
    setInvitationsToMe(formattedInvitationsToMe);

    // 2. Invitations From Me
    const { data, error } = await api.getInvitationsFromMe(userId);
    if (error) {
      console.log("loadMemberships getInvitationsFromMe error: ", error);
    }

    const formatted =
      data?.map((m) => {
        const profile = Array.isArray(m.user_profile)
          ? m.user_profile[0]
          : m.user_profile;

        return {
          user_id: profile.id,
          email: profile.email,
          display_name: profile.display_name,
          avatar_url: profile.avatar_url,
          joined_at: m.joined_at,
          invited_by: m.invited_by,
          status: m.status,
        };
      }) ?? [];

    setInvitationsFromMe(formatted);
    return data ?? [];
  };

  // LOAD
  const loadMemberships = async (workspaceId: string) => {
    if (!workspaceId) return;

    const { data, error } = await api.getMemberships(workspaceId);

    // console.log("MEMBERSHIPS RAW", { data, error, workspaceId });
    if (error) {
      console.log("loadMemberships error: ", error);
    }

    const formatted =
      data?.map((m) => {
        const profile = Array.isArray(m.profile) ? m.profile[0] : m.profile;

        return {
          role: m.role,
          user_id: profile.user_id,
          email: profile.email,
          display_name: profile.display_name,
          avatar_url: profile.avatar_url,
        };
      }) ?? [];

    setMemberships(formatted);

    // console.log("MEMBERSHIPS", formatted);
    return data ?? [];
  };

  // ADD

  // UPDATE

  // DELETE

  // load on workspaceId change
  useEffect(() => {
    if (!workspaceId || !userId) {
      setMemberships([]);
      setInvitationsToMe([]);
      setInvitationsFromMe([]);
      return;
    }

    loadMemberships(workspaceId);
    loadInvitations(userId);
  }, [workspaceId, userId]);

  return {
    memberships,
    setMemberships,
    invitationsFromMe,
    setInvitationsFromMe,
    invitationsToMe,
    setInvitationsToMe,
    //addWorkspace,
    //updateWorkspace,
    //deleteWorkspace,
  };
}
