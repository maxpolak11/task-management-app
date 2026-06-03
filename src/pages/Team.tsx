import { useAppData } from "../context/AppDataProvider";
import Header from "../layout/Header";
import { Pill } from "../ui/Pill";

export default function Team() {
  const { appDataLoading } = useAppData();
  const { memberships } = useAppData();

  console.log(memberships);
  if (appDataLoading) {
    return;
  } else {
    const pendingInvitations = memberships;

    return (
      <>
        <Header heading="Team" />
        {/* Invitations */}
        <div className="card rounded-lg p-6">
          <h3 className="font-semibold mb-5">
            Pending Invitations{" "}
            <Pill text={pendingInvitations.length.toString()} />
          </h3>
          {pendingInvitations.length === 0 ? (
            <p>No pending invitations.</p>
          ) : (
            <ul>
              {pendingInvitations.map((m) => (
                <li key={m.user_id}>
                  {m.display_name || m.email} has invited you to join the
                  workspace.
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Team members */}

        <div className="card rounded-lg p-6">
          <h3 className="font-semibold mb-5">
            Team Members <Pill text={memberships.length.toString()} />
          </h3>
          {memberships.length === 0 ? (
            <p>No team members yet.</p>
          ) : (
            <ul>
              {memberships.map((m) => (
                <li key={m.user_id} className="flex items-center gap-3">
                  {m.avatar_url ? (
                    <img
                      src={m.avatar_url}
                      alt={m.display_name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm text-white">
                      {m.display_name
                        ? m.display_name.charAt(0).toUpperCase()
                        : m.email.charAt(0).toUpperCase()}
                    </div>
                  )}

                  <span>{m.display_name || m.email}</span>
                  <span className="text-sm text-gray-500">({m.role})</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </>
    );
  }
}
