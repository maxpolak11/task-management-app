import { type ModalState } from "../../App.tsx";
import { useAppData } from "../../context/AppDataProvider";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import { api } from "../../services/supabaseService";
import Button from "../Button";
import { ModalWrapper } from "./ModalWrapper.tsx";

type Props = {
  modal: ModalState;
  onClose: () => void;
};

export const TeamModal = ({ modal, onClose }: Props) => {
  const { activeWorkspaceId } = useAppData();
  const { user } = useAuth();
  if (modal.type !== "team") return null;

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
    <ModalWrapper
      modal={modal}
      type="team"
      onClose={onClose}
      header="Invite Team Members"
      subheader="Type email address or username and press Enter"
    >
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
    </ModalWrapper>
  );
};
