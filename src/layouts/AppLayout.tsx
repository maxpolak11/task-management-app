import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";

function AppLayout() {
  return (
    <div className="flex h-screen bg-slate-900 text-white">
      <Sidebar />
      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
