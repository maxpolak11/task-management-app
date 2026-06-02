import { X } from "lucide-react";

import { useAppData } from "../../context/AppDataProvider";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import { api } from "../../services/supabaseService";
import Button from "../Button";

type Props = {
  modal: string | null;
  onClose: () => void;
};

export const TeamModal = ({ modal, onClose }: Props) => {
  const { activeWorkspaceId } = useAppData();
  const { user } = useAuth();
  if (modal !== "team") return null;

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const SubmittedData = new FormData(e.target);
    const emailorUsername = SubmittedData.get("emailOrUsername") as string;

    if (!emailorUsername) return;

    const { data, error } = await api.checkUserExists(emailorUsername);

    if (error) {
      console.error(error);
      return;
    }

    const userExists = !!data;

    if (userExists) {
      if (data.id === user?.id) {
        alert("You cannot invite yourself.");
        return;
      }
      if (!activeWorkspaceId) return;

      console.log({
        activeWorkspaceId,
        user: (await supabase.auth.getUser()).data.user?.id,
      });
      const invitationData = {
        user_id: data.id,
        role: "member",
        workspace_id: activeWorkspaceId,
        invitation_display: emailorUsername,
      };
      console.log("Invitation data:", invitationData);

      const { error } = await api.sendInvitation(invitationData);
      if (error) {
        console.error("Error sending invitation:", error);
        alert("Failed to send invitation. Please try again.");
        return;
      }
      alert("Invitation sent!");
      onClose();
    } else {
      alert(
        "User not found. Please check the email or username and try again.",
      );
    }
  };

  return (
    <div className="fixed inset-0 z-999 flex items-center justify-center">
      <div
        className="absolute inset-0 backdrop-blur-sm transition-opacity bg-bg/60 dark:bg-dark-bg/60"
        onClick={onClose}
      />

      <div className="relative p-6 w-full max-w-md border  rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 bg-bg dark:bg-dark-bg border-border dark:border-dark-border">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="mb-1">Invite Team Members</h2>
            <p className="muted">
              Type email address or username and press Enter
            </p>
          </div>
          <button
            onClick={onClose}
            className="transition-colors text-muted dark:text-dark-muted hover:text-text  dark:hover:text-dark-text"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            minLength={6}
            name="emailOrUsername"
            type="text"
            placeholder="Email or username"
            className="input"
          />
          <Button
            type="submit"
            text="Send Invitation"
            variant="primary"
            sendIcon={true}
            className="w-full"
          />
        </form>
      </div>
    </div>
  );
};
