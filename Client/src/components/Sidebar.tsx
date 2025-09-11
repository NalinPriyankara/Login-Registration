import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");
    navigate("/");
  };

  const links = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Profile", path: "/profile" },
    { name: "Users", path: "/users" },
    { name: "Permissions", path: "/permissions" },
    { name: "Departments", path: "/departments" },
    { name: "Employees", path: "/employees" },
    { name: "Projects", path: "/projects" },
  ];

  return (
    <aside className="w-64 bg-white shadow-md p-5 flex flex-col justify-between min-h-screen">
      <div>
        <h2 className="text-xl font-bold mb-6 text-green-600">My App</h2>
        <nav className="flex flex-col space-y-3">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-green-100 text-green-700 font-semibold"
                    : "text-gray-700 hover:bg-green-100"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <button
        onClick={logout}
        className="text-left px-3 py-2 rounded-lg hover:bg-red-100 hover:text-red-700 text-gray-700 transition"
      >
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
