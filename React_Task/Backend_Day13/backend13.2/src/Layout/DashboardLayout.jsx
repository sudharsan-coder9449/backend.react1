import { NavLink, Outlet } from "react-router-dom";

function DashboardLayout() {
  const linkClass = ({ isActive }) =>
    isActive
      ? "block mb-2 text-blue-600 font-semibold"
      : "block mb-2 text-gray-700";

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-100 p-4">
        <h2 className="text-xl font-bold mb-6">Dashboard</h2>

        <NavLink to="/dashboard" end className={linkClass}>
          Home
        </NavLink>

        <NavLink to="profile" className={linkClass}>
          Profile
        </NavLink>

        <NavLink to="settings" className={linkClass}>
          Settings
        </NavLink>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
