/* eslint-disable react/prop-types */
import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiPackage,
  FiBarChart2,
  FiSettings,
  FiX,
  FiBox,
} from "react-icons/fi";
const navigationItems = [
  {
    label: "داشبورد",
    path: "/dashboard",
    icon: FiGrid,
    end: true,
  },
  {
    label: "مدیریت محصولات",
    path: "/dashboard/products",
    icon: FiPackage,
  },
  {
    label: "گزارش‌ها",
    path: "/dashboard/reports",
    icon: FiBarChart2,
  },
  {
    label: "تنظیمات",
    path: "/dashboard/settings",
    icon: FiSettings,
  },
];
function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="بستن منوی کناری"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-gray-950/40 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-72 flex-col border-l border-gray-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-blue-600 text-white">
              <FiBox size={23} />
            </div>
            <div>
              <h2 className="font-bold text-gray-800">Warehouse</h2>
              <p className="text-xs text-gray-400">مدیریت انبار</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن منو"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <FiX size={20} />
          </button>
        </div>
        <nav className="flex-1 space-y-2 overflow-y-auto p-4">
          <p className="mb-4 px-3 text-xs font-semibold text-gray-400">
            منوی اصلی
          </p>
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                  }`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
        <div className="border-t border-gray-100 p-5">
          <p className="text-xs text-gray-400">Inventory Management</p>
          <p className="mt-1 text-xs text-gray-500">نسخه اولیه پنل مدیریت</p>
        </div>
      </aside>
    </>
  );
}
export default Sidebar;
