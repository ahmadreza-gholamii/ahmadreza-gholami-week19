import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
    const { logout } = useAuth();
  return (
    <div className="p-8">
      <h1 className="text-xl font-bold">Dashboard</h1>
      <button
        onClick={logout}
        className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white"
      >
        خروج از حساب
      </button>
    </div>
    );
}

export default Dashboard;
