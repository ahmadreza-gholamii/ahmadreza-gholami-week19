import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

function ProtectedRoute() {
  const { isAuthenticated, isInitialized } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  if (!isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center" dir="rtl">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
        <span className="ms-3 text-sm text-gray-600">
          {t("common.loadingSession")}
        </span>
      </div>
    );
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet />;
}

function GuestRoute() {
  const { isAuthenticated, isInitialized } = useAuth();
  const { t } = useLanguage();
  if (!isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center" dir="rtl">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
        <span className="ms-3 text-sm text-gray-600">
          {t("common.loadingSession")}
        </span>
      </div>
    );
  }
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Outlet />;
}

export { ProtectedRoute, GuestRoute };
