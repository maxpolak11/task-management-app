import { ChevronDown, LogOut, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useUser } from "../context/UserContext";

export const UserProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { signOut } = useAuth();
  const { userProfile } = useUser();

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle outside click - init
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    // add outside click listener
    document.addEventListener("mousedown", handleClickOutside);

    // remove outside click listener
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Open Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2.5 p-1.5 pr-3 rounded-xl border  transition-all duration-200 focus:outline-none card hover:border-primary dark:hover:border-dark-primary"
      >
        {/* Profile Picture or initials */}
        <div className="w-8 h-8 rounded-full  text-white flex items-center justify-center font-semibold text-sm shadow-md shadow-purple-500/20 bg-primary dark:bg-dark-primary">
          {userProfile?.display_name?.substring(0, 1)}
        </div>

        {/* User Name */}
        <div className="flex items-center space-x-1.5 text-left">
          <span className="text-sm font-medium">
            {userProfile?.display_name
              ? userProfile?.display_name?.length > 6
                ? userProfile?.display_name.substring(0, 6) + "..."
                : userProfile?.display_name
              : "User"}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5  transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </div>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-xl border  p-1.5 shadow-xl shadow-zinc-200/50 dark:shadow-none z-50 animate-in fade-in slide-in-from-top-1 duration-150 card">
          {/* User information */}
          <div className="px-3 py-2 border-b mb-1 border-border dark:border-dark-border">
            <p className="text-xs text-muted dark:text-dark-muted">
              Logged in as
            </p>
            <p className="text-sm font-medium truncate">{userProfile?.email}</p>
          </div>

          {/* /profile link button */}
          <button className="flex items-center w-full space-x-2 px-3 py-2 text-sm hover:bg-border dark:hover:bg-dark-border rounded-lg transition-colors">
            <User className="w-4 h-4" />
            <NavLink to="/profile" onClick={() => setIsOpen(!isOpen)}>
              Your Profile
            </NavLink>
          </button>

          {/* Logout */}
          <button
            onClick={() => signOut()}
            className="flex items-center w-full space-x-2 px-3 py-2 text-sm rounded-lg transition-colors mt-1 text-red hover:bg-red/10"
          >
            <LogOut className="w-4 h-4" />
            <span>Log out</span>
          </button>
        </div>
      )}
    </div>
  );
};
