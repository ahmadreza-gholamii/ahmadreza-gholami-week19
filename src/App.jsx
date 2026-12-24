import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute, GuestRoute } from "./utils/AuthRoutes";
import Login from "./components/pages/auth/Login";
import Register from "./components/pages/auth/Register";
import Dashboard from "./components/pages/Dashboard/Dashboard";
import DashboardLayout from "./components/layouts/DashboardLayout";
import Products from "./components/pages/Dashboard/Products";
import Reports from "./components/pages/Dashboard/Reports";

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
          <Route path="products/new" element={<Products openCreateOnLoad />} />
          <Route path="products" element={<Products />} />
          <Route path="favorites" element={<Products favoritesOnly />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Route>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
export default App;
