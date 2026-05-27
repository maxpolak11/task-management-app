import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return null;

  // Jeśli brak użytkownika, przekieruj do logowania
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Jeśli użytkownik jest, renderuj "dzieci" (czyli podstrony)
  return <Outlet />;
};
