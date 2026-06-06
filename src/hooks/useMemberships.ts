import { useQuery } from "@tanstack/react-query";

import { useAuth } from "../context/AuthContext";
import { api } from "../services/supabaseService";
import { useUIStore } from "../store/useUIStore";
import type { Membership } from "../types";

export function useMemberships() {
  const activeWorkspaceId = useUIStore((state) => state.activeWorkspaceId);
  const { user } = useAuth();
  const userId = user?.id ?? null;

  // =========================
  // MEMBERSHIPS (workspace scoped)
  // =========================
  const membershipsQuery = useQuery({
    queryKey: ["memberships", activeWorkspaceId],
    queryFn: async () => {
      if (!activeWorkspaceId) return [];

      const { data, error } = await api.getMemberships(activeWorkspaceId);

      if (error) throw error;

      const formatted: Membership[] =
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

      return formatted;
    },
    enabled: !!activeWorkspaceId,
  });

  // =========================
  // INVITATIONS TO ME (user scoped)
  // =========================
  const invitationsToMeQuery = useQuery({
    queryKey: ["invitationsToMe", userId],
    queryFn: async () => {
      if (!userId) return [];

      const { data, error } = await api.getInvitationsToMe(userId);

      if (error) throw error;

      return (
        data?.map((m) => {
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
        }) ?? []
      );
    },
    enabled: !!userId,
  });

  // =========================
  // INVITATIONS FROM ME (user scoped)
  // =========================
  const invitationsFromMeQuery = useQuery({
    queryKey: ["invitationsFromMe", userId],
    queryFn: async () => {
      if (!userId) return [];

      const { data, error } = await api.getInvitationsFromMe(userId);

      if (error) throw error;

      return (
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
        }) ?? []
      );
    },
    enabled: !!userId,
  });

  // =========================
  // API
  // =========================
  return {
    memberships: membershipsQuery.data ?? [],
    invitationsToMe: invitationsToMeQuery.data ?? [],
    invitationsFromMe: invitationsFromMeQuery.data ?? [],

    isLoading:
      membershipsQuery.isLoading ||
      invitationsToMeQuery.isLoading ||
      invitationsFromMeQuery.isLoading,
  };
}
