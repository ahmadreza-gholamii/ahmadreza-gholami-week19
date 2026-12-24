/* eslint-disable react/prop-types */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiBell,
  FiChevronDown,
  FiLogOut,
  FiUser,
} from "react-icons/fi";
import { useAuth } from "../../../../context/AuthContext";
function Header({ onMenuClick }) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    setIsUserMenuOpen(false);
    logout();
    navigate("/login", { replace: true });
  };
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="باز کردن منو"
          className="rounded-xl p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          <FiMenu size={22} />
        </button>
        <div>
          <h1 className="text-base font-bold text-gray-800 sm:text-lg">
            پنل مدیریت
          </h1>
          <p className="hidden text-xs text-gray-400 sm:block">
            مدیریت و بررسی موجودی انبار
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          aria-label="اعلان‌ها"
          className="relative rounded-xl p-2.5 text-gray-500 transition hover:bg-gray-100"
        >
          <FiBell size={20} />
        </button>
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsUserMenuOpen((prev) => !prev)}
            aria-expanded={isUserMenuOpen}
            className="flex items-center gap-2 rounded-xl p-2 transition hover:bg-gray-50"
          >
            <div className="flex size-9 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <FiUser size={18} />
            </div>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-gray-700">مدیر سیستم</p>
              <p className="text-xs text-gray-400">حساب کاربری</p>
            </div>
            <FiChevronDown
              size={16}
              className={`text-gray-400 transition ${
                isUserMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          {isUserMenuOpen && (
            <div className="absolute left-0 top-full mt-2 w-48 overflow-hidden rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
              >
                <FiLogOut size={17} />
                خروج از حساب
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
export default Header;
