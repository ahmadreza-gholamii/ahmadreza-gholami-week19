/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  FiMenu,
  FiChevronDown,
  FiLogOut,
  FiUser,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import { useAuth } from "../../../../context/AuthContext";
import { useUi } from "../../../../context/UiContext";
import { useLanguage } from "../../../../context/LanguageContext";
function Header({ onMenuClick }) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const { logout } = useAuth();
  const { theme, toggleTheme } = useUi();
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  useEffect(() => {
    if (!isUserMenuOpen) return undefined;
    const handlePointerDown = (event) => {
      if (!userMenuRef.current?.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsUserMenuOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isUserMenuOpen]);
  const pageTitle = location.pathname.includes("/favorites")
    ? t("nav.favorites")
    : location.pathname.includes("/products")
      ? t("nav.products")
      : location.pathname.includes("/reports")
        ? t("nav.reports")
        : t("nav.dashboard");
  const handleLogout = () => {
    setIsUserMenuOpen(false);
    logout();
  };
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[var(--color-border)] app-surface px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label={t("nav.open")}
          className="rounded-xl p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          <FiMenu size={22} />
        </button>
        <div>
          <h1 className="text-base font-bold text-gray-800 sm:text-lg">
            {pageTitle}
          </h1>
          <p className="hidden text-xs text-gray-400 sm:block">
            {t("header.inventory")}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={t("header.theme")}
          className="rounded-xl p-2.5 app-muted-text hover:bg-[var(--color-surface-muted)]"
        >
          {theme === "dark" ? <FiSun size={20} /> : <FiMoon size={20} />}
        </button>
        <button
          type="button"
          onClick={() => setLanguage(language === "fa" ? "en" : "fa")}
          className="rounded-lg border border-[var(--color-border)] px-2.5 py-2 text-xs font-bold app-text"
          aria-label={t("header.language")}
        >
          {language === "fa" ? "EN" : "فا"}
        </button>
        <div ref={userMenuRef} className="relative">
          <button
            type="button"
            onClick={() => setIsUserMenuOpen((prev) => !prev)}
            aria-expanded={isUserMenuOpen}
            className="flex items-center gap-2 rounded-xl p-2 transition hover:bg-gray-50"
          >
            <div className="flex size-9 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <FiUser size={18} />
            </div>
            <FiChevronDown
              size={16}
              className={`text-gray-400 transition ${
                isUserMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          {isUserMenuOpen && (
            <div className="absolute end-0 top-full mt-2 w-48 overflow-hidden rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
              >
                <FiLogOut size={17} />
                {t("header.logout")}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
export default Header;
