import { MoreVertical } from "lucide-react";

import { useAppData } from "../context/AppDataProvider";
import { useAuth } from "../context/AuthContext";
import Header from "../layout/Header";
import { api } from "../services/supabaseService";
import Button from "../ui/Button";
import { InputSelectArrow } from "../ui/InputSelectArrow";
import { Pill } from "../ui/Pill";
import { formatTimeAgo } from "../utils/formatters";

export default function Team() {
  const { appDataLoading, activeWorkspaceId } = useAppData();
  const { memberships, invitationsToMe, invitationsFromMe } = useAppData();
  const { user } = useAuth();

  // console.log(memberships);
  if (appDataLoading) {
    return;
  } else {
    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();

      const SubmittedData = new FormData(e.target);
      const email = SubmittedData.get("email") as string;
      const role = SubmittedData.get("role") as string;

      if (!email) return;

      const { data, error } = await api.checkUserExists(email);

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

        // check if invitation already been sent
        const { data: existing } = await api.checkInvitationExist(
          activeWorkspaceId,
          data.id,
        );

        if (existing) {
          alert("User already been invited!");
          console.log(data);
        } else {
          //send invitation
          const invitationData = {
            user_id: data.id,
            role: role.toLowerCase(),
            workspace_id: activeWorkspaceId,
            invited_by: user?.id,
            status: "pending",
          };
          console.log("Invitation data:", invitationData);

          const { error } = await api.sendInvitation(invitationData);
          if (error) {
            console.error("Error sending invitation:", error);
            alert("Failed to send invitation. Please try again.");
            return;
          }
          alert("Invitation sent!");
        }
      } else {
        alert(
          "User not found. Please check the email or username and try again.",
        );
      }
    };

    return (
      <>
        <Header heading="Team" />
        {/* Invitations */}
        <div className="card rounded-lg p-6">
          <h3 className="font-semibold mb-5">
            Pending Invitations{" "}
            <Pill
              text={(
                invitationsToMe.length + invitationsFromMe.length
              ).toString()}
            />
          </h3>
          {invitationsToMe.length + invitationsFromMe.length === 0 ? (
            <p>No pending invitations.</p>
          ) : (
            <ul className="divide-y divide-border dark:divide-dark-border">
              {invitationsToMe.map((m) => (
                <li
                  key={m.user_id}
                  className="flex gap-4 items-center justify-between py-4"
                >
                  <div className="flex gap-4 items-center">
                    {m.avatar_url ? (
                      <img
                        src={m.avatar_url}
                        alt={m.display_name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-lg font-semibold text-white">
                        {m.display_name
                          ? m.display_name.charAt(0).toUpperCase()
                          : m.email.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <p className="font-medium">{m.display_name}</p>
                      <p className="muted text-sm">{m.email}</p>
                    </div>
                  </div>
                  <span className="text-sm muted">
                    Invited {formatTimeAgo(m.joined_at || "")}
                  </span>
                  <div className="flex gap-4">
                    <Button
                      className="text-sm px-1"
                      variant="green"
                      text="Accept"
                      size="small"
                      checkIcon
                    />
                    <Button
                      cancelIcon
                      variant="delete"
                      text="Decline"
                      size="small"
                    />
                  </div>
                </li>
              ))}
              {invitationsFromMe.map((m) => (
                <li
                  key={m.user_id}
                  className="flex gap-4 items-center justify-between py-4"
                >
                  <div className="flex gap-4 items-center">
                    {m.avatar_url ? (
                      <img
                        src={m.avatar_url}
                        alt={m.display_name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-lg font-semibold text-white">
                        {m.display_name
                          ? m.display_name.charAt(0).toUpperCase()
                          : m.email.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <p className="font-medium">{m.display_name}</p>
                      <p className="muted text-sm">{m.email}</p>
                    </div>
                  </div>
                  <span className="border rounded-xl py-0.5 px-3 capitalize muted text-sm bg-muted/20 border-muted/15">
                    Invited by you
                  </span>
                  <span className="text-sm muted">
                    Invited {formatTimeAgo(m.joined_at || "")}
                  </span>
                  <div className="flex gap-4">
                    <Button
                      className="text-sm px-1"
                      variant="secondary"
                      text="Resend"
                      size="small"
                      resendIcon
                    />
                    <Button
                      deleteIcon
                      variant="delete"
                      text="Cancel"
                      size="small"
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Team members */}
        <div className="flex gap-6">
          <div className="card rounded-lg p-6 flex-3">
            <h3 className="font-semibold mb-5">
              Team Members <Pill text={memberships.length.toString()} />
            </h3>
            {memberships.length === 0 ? (
              <p>No team members yet.</p>
            ) : (
              <ul>
                {memberships.map((m) => (
                  <li
                    key={m.user_id}
                    className="flex gap-4 items-center justify-between"
                  >
                    <div className="flex gap-4 items-center">
                      {m.avatar_url ? (
                        <img
                          src={m.avatar_url}
                          alt={m.display_name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-lg font-semibold text-white">
                          {m.display_name
                            ? m.display_name.charAt(0).toUpperCase()
                            : m.email.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="font-medium">{m.display_name}</p>
                        <p className="muted text-sm">{m.email}</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-center">
                      <span
                        className={`border rounded-xl py-0.5 px-2 capitalize ${
                          {
                            owner:
                              "text-primary text-sm bg-primary/20 border-primary/15",
                            admin:
                              "text-primary text-sm bg-primary/20 border-primary/15",
                            member:
                              "text-primary text-sm bg-primary/20 border-primary/15",
                          }[m.role || "member"]
                        }`}
                      >
                        {m.role}
                      </span>
                      {m.role != "owner" && (
                        <button className="flex font-bold text-lg">
                          <MoreVertical width={22} height={22} />
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {/* Invite New Member */}
          <div id="invite" className="card rounded-lg p-6 flex-2 scroll-mt-6">
            <h3 className="font-semibold mb-1">Invite New Member</h3>
            <p className="mb-5 muted text-sm">
              Send an invitation to join your team.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <label htmlFor="team-invite-form-email" className=" text-sm mb-1">
                Email
              </label>
              <input
                id="team-invite-form-email"
                required
                minLength={6}
                name="email"
                type="email"
                placeholder="Enter email address..."
                className="input"
              />
              <label htmlFor="team-invite-form-role" className=" text-sm mb-1">
                Role
              </label>
              <div className="relative">
                <select
                  id="team-invite-form-role"
                  name="role"
                  className="input appearance-none cursor-pointer"
                >
                  <option value="Member">Member</option>
                  <option value="Admin">Admin</option>
                </select>
                <InputSelectArrow />
              </div>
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
      </>
    );
  }
}
