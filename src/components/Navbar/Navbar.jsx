// src/components/Navbar/Navbar.jsx
import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import { ArrowLeft, LogOut, User, Settings, Home } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* ---------- LEFT SECTION ---------- */}
          <div className="flex items-center space-x-3">
            {/* Back Button */}
            {location.pathname !== "/" && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleGoBack}
                className="flex items-center space-x-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white px-3 py-2 rounded-lg transition-all"
              >
                <ArrowLeft size={18} />
                <span className="text-sm font-medium hidden sm:inline">Back</span>
              </motion.button>
            )}

            {/* Logo */}
            <Link
              to="/"
              className="flex items-center space-x-2 group"
            >
              <div className="w-9 h-9 bg-blue-500 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <span className="text-white font-bold text-sm">DC</span>
              </div>
              <span className="text-xl font-bold text-gray-800 dark:text-white tracking-tight">
                DevConnect
              </span>
            </Link>
          </div>

          {/* ---------- RIGHT SECTION ---------- */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            <NavItem to="/" label="Home" icon={<Home size={18} />} />

            {isAuthenticated ? (
              <>
                <NavItem to="/profile" label="Profile" icon={<User size={18} />} />
                <NavItem to="/settings" label="Settings" icon={<Settings size={18} />} />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogout}
                  className="flex items-center space-x-1 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition-colors"
                >
                  <LogOut size={18} />
                  <span className="hidden sm:inline text-sm font-medium">Logout</span>
                </motion.button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Login
              </Link>
            )}

            {/* Theme Toggle */}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

/* ---------- SMALL COMPONENT FOR LINKS ---------- */
const NavItem = ({ to, label, icon }) => (
  <Link
    to={to}
    className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-all"
  >
    {icon}
    <span className="hidden sm:inline text-sm font-medium">{label}</span>
  </Link>
);

export default Navbar;

