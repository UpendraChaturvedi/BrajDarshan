import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, LogOut, User, LayoutDashboard } from "lucide-react";
import AuthContext from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getDashboardLink = () => {
    if (user?.role === "admin") return "/admin";
    if (user?.role === "service_provider") return "/provider";
    return "/planner";
  };

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-white/20 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="bg-gradient-to-tr from-braj-500 to-braj-600 p-2 rounded-lg text-white transform group-hover:rotate-12 transition-all">
            <MapPin size={24} fill="currentColor" />
          </div>
          <span className="self-center text-2xl font-serif font-bold whitespace-nowrap text-gray-900 group-hover:text-braj-600 transition-colors">
            Braj Darshan
          </span>
        </Link>

        <div className="flex md:order-2 space-x-3 gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <Link to={getDashboardLink()}>
                <button className="hidden md:flex items-center gap-2 text-sm font-semibold text-gray-700 bg-braj-100 px-4 py-2 rounded-full hover:bg-braj-200 transition">
                  <LayoutDashboard size={16} className="text-braj-600" />
                  <span>Dashboard</span>
                </button>
              </Link>

              <div className="hidden md:flex items-center gap-2 text-sm font-semibold text-gray-700">
                <User size={16} className="text-braj-600" />
                <span className="capitalize">
                  {user.name} ({user.role})
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="text-white bg-red-500 hover:bg-red-600 font-medium rounded-lg text-sm px-4 py-2 flex items-center gap-2 transition-all"
              >
                <LogOut size={16} />{" "}
                <span className="hidden md:inline">Logout</span>
              </button>
            </div>
          ) : (
            <Link to="/login">
              <button className="text-white bg-gradient-to-r from-braj-500 to-braj-700 hover:from-braj-600 hover:to-braj-800 shadow-lg shadow-braj-500/30 font-medium rounded-lg text-sm px-5 py-2.5 transition-all hover:scale-105">
                Login / Join
              </button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
