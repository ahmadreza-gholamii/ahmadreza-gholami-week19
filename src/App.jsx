import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute, GuestRoute } from "./utils/AuthRoutes";
import Login from "./components/pages/auth/Login";
import Register from "./components/pages/auth/Register";
import Dashboard from "./components/pages/Dashboard/Dashboard";
import DashboardLayout from "./components/layouts/DashboardLayout";
import Products from "./components/pages/Dashboard/Products";

function PlaceholderPage({ title }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8">
      <h2 className="text-xl font-bold text-gray-800">{title}</h2>
      <p className="mt-2 text-sm text-gray-500">
        این بخش در مراحل بعدی پیاده‌سازی خواهد شد.
      </p>
    </div>
  );
}
function App() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route
            path="reports"
            element={<PlaceholderPage title="گزارش‌ها" />}
          />
          <Route
            path="settings"
            element={<PlaceholderPage title="تنظیمات" />}
          />
        </Route>
      </Route>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
export default App;
