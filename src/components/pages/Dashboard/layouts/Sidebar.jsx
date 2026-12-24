/* eslint-disable react/prop-types */
import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiPackage,
  FiBarChart2,
  FiStar,
  FiPlus,
  FiX,
  FiChevronLeft,
} from "react-icons/fi";
import { useLanguage } from "../../../../context/LanguageContext";
import logo from "../../../../assets/icons/Union.svg";
function Sidebar({ isOpen, isCollapsed, onClose, onToggleCollapse }) {
  const { t, language } = useLanguage();
  const navigationItems = [
    { label: t("nav.dashboard"), path: "/dashboard", icon: FiGrid, end: true },
    { label: t("nav.products"), path: "/dashboard/products", icon: FiPackage },
    { label: t("nav.reports"), path: "/dashboard/reports", icon: FiBarChart2 },
    { label: t("nav.favorites"), path: "/dashboard/favorites", icon: FiStar },
  ];
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label={t("nav.close")}
          onClick={onClose}
          className="fixed inset-0 z-40 bg-gray-950/40 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 z-50 flex flex-col border-e app-surface transition-[width,transform] duration-200 ${
          language === "fa" ? "right-0" : "left-0"
        } ${isCollapsed ? "w-[88px]" : "w-[272px]"} ${
          isOpen
            ? "translate-x-0"
            : language === "fa"
              ? "translate-x-full lg:translate-x-0"
              : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-[var(--color-border)] px-5">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="size-10 shrink-0" />
            {!isCollapsed && (
              <div>
                <h2 className="font-bold app-text">Warehouse</h2>
                <p className="text-xs app-muted-text">
                  {t("header.inventory")}
                </p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("nav.close")}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <FiX size={20} />
          </button>
        </div>
        <nav className="flex-1 space-y-2 overflow-y-auto p-3">
          {!isCollapsed && (
            <p className="mb-4 px-3 text-xs font-semibold app-muted-text">
              {t("nav.menu")}
            </p>
          )}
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
                {!isCollapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
          <NavLink
            to="/dashboard/products/new"
            end
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700 ${
                isActive ? "ring-2 ring-blue-300 ring-offset-2" : ""
              }`
            }
            aria-label={t("products.add")}
          >
            <FiPlus size={19} />
            {!isCollapsed && <span>{t("products.add")}</span>}
          </NavLink>
        </nav>
        <div className="border-t border-[var(--color-border)] p-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={t("nav.collapse")}
            className="hidden w-full items-center justify-center rounded-lg p-2 app-muted-text hover:bg-[var(--color-surface-muted)] lg:flex"
          >
            <FiChevronLeft className={isCollapsed ? "rotate-180" : ""} />
          </button>
        </div>
      </aside>
    </>
  );
}
export default Sidebar;
