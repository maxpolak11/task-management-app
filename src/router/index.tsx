import { createBrowserRouter } from "react-router-dom";
import Tasks from "../pages/Tasks";
import LoginPage from "../pages/LoginPage";
import { ProtectedRoute } from "./ProtectedRoute";
import App from "../App";
import Dashboard from "../pages/Dashboard";
import Kanban from "../pages/Kanban";
import Calendar from "../pages/Calendar";
import Team from "../pages/Team";
import Settings from "../pages/Settings";
import RegisterPage from "../pages/RegisterPage";
import Projects from "../pages/Projects";
import { TaskProvider } from "../context/TaskContext";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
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
            element: (
              <TaskProvider>
                <Tasks />
              </TaskProvider>
            ),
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
            path: "/settings", // Domyślna strona wewnątrz layoutu
            element: <Settings />,
          },
          {
            path: "/projects", // Domyślna strona wewnątrz layoutu
            element: <Projects />,
          },
          // Tutaj inne strony, które też mają mieć Sidebar (np. /settings)
        ],
      },
    ],
  },
]);
