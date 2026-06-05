import { useNavigate } from "react-router-dom";

import { useAppData } from "../context/AppDataProvider";
import { useUser } from "../context/UserContext";
import Header from "../layout/Header";
import { supabase } from "../lib/supabase";
import Button from "../ui/Button";

export default function Profile() {
  const { appDataLoading } = useAppData();
  const { userProfile } = useUser();
  const navigate = useNavigate();

  const deleteAccount = async () => {
    if (userProfile === null || userProfile.id === null) return;

    const res = await fetch(
      "https://kkefuhuhkyijjdrpxkee.supabase.co/functions/v1/delete-users",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`,
        },
        body: JSON.stringify({
          user_id: userProfile.id,
        }),
      },
    );
    const data = await res.json();

    console.log("status", res.status);
    console.log("data", data);

    await supabase.auth.signOut();
    navigate("/");
  };

  if (appDataLoading) {
    return;
  } else {
    return (
      <>
        <Header heading="Profile" />
        <div className="card rounded-lg p-6">
          <h4>Todo:</h4>
          <ul className="list-disc list-inside mb-4 mt-2">
            <li>Change Password</li>
            <li>Change Display Name</li>
            <li>Change Email</li>
            <li>Add Avatar</li>
          </ul>

          <h4 className="mb-2">Delete Account</h4>
          <Button
            onClick={deleteAccount}
            variant="delete"
            text="Delete Account"
            size="medium"
          />
        </div>
      </>
    );
  }
}
