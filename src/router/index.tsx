import { createBrowserRouter } from "react-router-dom";

import App from "../App";
import Calendar from "../pages/Calendar";
import Dashboard from "../pages/Dashboard/Dashboard";
import Kanban from "../pages/Kanban/Kanban";
import LoginPage from "../pages/Login-Register/LoginPage";
import RegisterPage from "../pages/Login-Register/RegisterPage";
import Profile from "../pages/Profile";
import Projects from "../pages/Projects/Projects";
import Tasks from "../pages/Tasks";
import Team from "../pages/Team";
import { ProtectedRoute } from "./ProtectedRoute";
import { PublicRoute } from "./PublicRoute";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
  {
    path: "/register",
    element: (
      <PublicRoute>
        <RegisterPage />
      </PublicRoute>
    ),
  },
  {
    element: <ProtectedRoute />, // 1. Najpierw sprawdzamy czy zalogowany
    children: [
      {
        path: "/",
        element: <App />, // 2. App.tsx staje się naszym Layoutem z Sidebarem
        children: [
          {
            path: "/", // Domyślna strona wewnątrz layoutu
            element: <Dashboard />,
          },
          {
            path: "/tasks", // Domyślna strona wewnątrz layoutu
            element: <Tasks />,
          },
          {
            path: "/kanban", // Domyślna strona wewnątrz layoutu
            element: <Kanban />,
          },
          {
            path: "/calendar", // Domyślna strona wewnątrz layoutu
            element: <Calendar />,
          },
          {
            path: "/team", // Domyślna strona wewnątrz layoutu
            element: <Team />,
          },
          {
            path: "/projects", // Domyślna strona wewnątrz layoutu
            element: <Projects />,
          },
          {
            path: "/profile", // Domyślna strona wewnątrz layoutu
            element: <Profile />,
          },
          // Tutaj inne strony, które też mają mieć Sidebar (np. /settings)
        ],
      },
    ],
  },
]);
