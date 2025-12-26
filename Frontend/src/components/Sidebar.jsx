import React from "react";
import { Link, useLocation } from "react-router-dom";
import { AiOutlineHome, AiOutlineUser, AiOutlineTeam } from "react-icons/ai";
import { BiBarChart } from "react-icons/bi";
import { FiMenu, FiX } from "react-icons/fi";

const NAV_LINKS = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: <AiOutlineHome size={24} />,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: <BiBarChart size={24} />,
  },
  {
    name: "Patients",
    path: "/patients",
    icon: <AiOutlineTeam size={24} />,
  },
  {
    name: "Profile",
    path: "/profile",
    icon: <AiOutlineUser size={24} />,
  },
];

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const location = useLocation();

  return (
    <nav
      className={`sticky top-0 h-screen bg-gray-900 text-gray-100 flex flex-col transition-all duration-300
        ${isCollapsed ? "w-20" : "w-64"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 h-16">
        {!isCollapsed && (
          <span className="text-xl font-bold truncate">HealthPlus</span>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded hover:bg-gray-800"
        >
          {isCollapsed ? <FiMenu size={24} /> : <FiX size={24} />}
        </button>
      </div>

      {/* Navigation */}
      <ul className="flex-1 px-3 space-y-2 mt-4">
        {NAV_LINKS.map(({ name, path, icon }) => {
          const isActive = location.pathname === path;

          return (
            <li key={path}>
              <Link
                to={path}
                className={`flex items-center p-3 rounded-lg transition-colors relative group
                  ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`}
              >
                <div className="min-w-6">{icon}</div>

                {!isCollapsed && (
                  <span className="ml-4 whitespace-nowrap">{name}</span>
                )}

                {/* Tooltip */}
                {isCollapsed && (
                  <span className="absolute left-16 bg-gray-700 px-2 py-1 text-xs rounded opacity-0 group-hover:opacity-100 transition">
                    {name}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Footer */}
      <div className="border-t border-gray-800 p-4">
        <div className="flex items-center gap-3">
          <img
            src="https://ui-avatars.com/api/?name=John+Doe"
            alt="User"
            className="w-10 h-10 rounded-full"
          />
          {!isCollapsed && (
            <div className="overflow-hidden">
              <p className="text-sm font-medium truncate">John Doe</p>
              <p className="text-xs text-gray-400">Admin</p>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;
