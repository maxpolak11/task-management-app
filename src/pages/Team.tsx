import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import { useAppData } from "../context/AppDataProvider";
import Header, { headerStyles } from "../layout/Header";
import Button from "../ui/Button";
import { EmptyState } from "../ui/EmptyStates";

type OutletContextType = {
  openTeamModal: () => void;
};

export default function Team() {
  const { appDataLoading } = useAppData();
  const { memberships } = useAppData();
  const { openTeamModal } = useOutletContext<OutletContextType>();
  const [activeTeamTab, setActiveTeamTab] = useState("members");

  if (appDataLoading) {
    return;
  } else {
    // invitations?

    // If the user has teams, show the team page. Otherwise, show the empty state.
    if (memberships.length > 1) {
      return (
        <>
          <div className={`${headerStyles}`}>
            <Header heading="Team" inline />
            <Button
              className="ml-16"
              variant="primary"
              text="Add Members"
              plusIcon
              header
              onClick={openTeamModal}
            />
          </div>
          <div className="card rounded-lg">
            {/* TABS */}
            <div className="flex">
              <button
                className={`opacity-90 flex-1 p-5 border-b border-default font-medium transition-colors ${
                  activeTeamTab === "members"
                    ? "border-b-0 opacity-100 rounded-br-none primary-text"
                    : "rounded-br-lg border-r text-muted hover:text-text dark:hover:text-dark-text"
                }`}
                onClick={() => setActiveTeamTab("members")}
              >
                Current Team Members
              </button>
              <button
                className={`opacity-90 flex-1 p-5 border-b border-default font-medium transition-colors ${
                  activeTeamTab === "invites"
                    ? "border-b-0 opacity-100 primary-text"
                    : "text-muted border-l rounded-bl-lg hover:text-text dark:hover:text-dark-text"
                }`}
                onClick={() => setActiveTeamTab("invites")}
              >
                Pending Invitations
              </button>
            </div>
            {/* Tab Contents */}
            <div className="p-5">
              {activeTeamTab === "members" && (
                <div>
                  <p>Currently Building feature...</p>
                </div>
              )}

              {activeTeamTab === "invites" && (
                <div>
                  <p>Currently Building feature...</p>
                </div>
              )}
            </div>
          </div>
        </>
      );
    } else {
      return <EmptyState type="team" onAction={openTeamModal} />;
    }
  }
}
