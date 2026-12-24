import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../pages/Dashboard/layouts/Header";
import Sidebar from "../pages/Dashboard/layouts/Sidebar";
function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const closeSidebar = () => setIsSidebarOpen(false);
  return (
    <div dir="rtl" className="min-h-screen bg-gray-50">
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      <div className="min-h-screen lg:mr-72">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
export default DashboardLayout;
