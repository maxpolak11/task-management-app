// App.tsx
import { Outlet } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar"; // Popraw ścieżkę do Sidebaru
import { UserProvider } from "./context/UserContext";
import { ThemeProvider } from "./context/ThemeContext";
import { WorkspaceProvider } from "./context/WorkspaceProvider";

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <WorkspaceProvider>
          <div
            id="content"
            className="flex text-white rounded-lg border border-gray"
          >
            <Sidebar />
            <main className="flex-col flex-1 p-6 space-y-6">
              <Outlet />
            </main>
          </div>
        </WorkspaceProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
