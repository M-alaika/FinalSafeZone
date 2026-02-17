import React from "react";
import { FaBell, FaHome, FaMapMarkerAlt, FaMap, FaSignOutAlt } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import "./UserNavigation.css";

function UserNavigation() {
  const navigate = useNavigate();
  const location = useLocation(); // Get current route

  const navItems = [
    { name: "Home", icon: <FaHome />, path: "/UserDashboard" },
    { name: "Safe Travel", icon: <FaMapMarkerAlt />, path: "/SafeTravel" },
    { name: "Zone", icon: <FaMap />, path: "/Zones" },
  ];

  const goToNotifications = () => navigate("/notifications");
  const goToLogin = () => navigate("/Login"); // Logout → go to login screen

  return (
    <nav className="user-nav">
      {/* Left: Title */}
      <div className="nav-title">
        <h1>Dashboard</h1>
      </div>

      {/* Center: Navigation Items */}
      <div className="nav-items">
        {navItems.map((item) => (
          <div
            key={item.name}
            className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
            onClick={() => navigate(item.path)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      {/* Right: Bell + Logout */}
      <div className="nav-right">
        <div
          className={`nav-bell ${location.pathname === "/notifications" ? "active" : ""}`}
          onClick={goToNotifications}
        >
          <FaBell className="nav-icon" />
        </div>

        <div className="nav-logout" onClick={goToLogin}>
          <FaSignOutAlt className="nav-icon" />
        </div>
      </div>
    </nav>
  );
}

export default UserNavigation;
