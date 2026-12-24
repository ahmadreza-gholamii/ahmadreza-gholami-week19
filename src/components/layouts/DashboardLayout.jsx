import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../pages/Dashboard/layouts/Header";
import Sidebar from "../pages/Dashboard/layouts/Sidebar";
function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const closeSidebar = () => setIsSidebarOpen(false);
  return (
    <div className="min-h-screen" style={{ background: "var(--color-bg)" }}>
      <Sidebar
        isOpen={isSidebarOpen}
        isCollapsed={isSidebarCollapsed}
        onClose={closeSidebar}
        onToggleCollapse={() => setIsSidebarCollapsed((previous) => !previous)}
      />
      <div
        className={`min-h-screen transition-[margin] duration-200 ${isSidebarCollapsed ? "lg:ms-[88px]" : "lg:ms-[272px]"}`}
      >
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
export default DashboardLayout;
