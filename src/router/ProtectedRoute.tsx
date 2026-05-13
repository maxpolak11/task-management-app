import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Preloader from "../components/ui/Preloader";

export const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return <Preloader />;

  // Jeśli brak użytkownika, przekieruj do logowania
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Jeśli użytkownik jest, renderuj "dzieci" (czyli podstrony)
  return <Outlet />;
};
