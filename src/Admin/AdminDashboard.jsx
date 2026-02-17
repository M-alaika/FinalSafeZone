import React from "react";
import "../Admin/AdminDashboard.css";
import logo from "../assets/SafeZoneIcon.jpg"; // Replace with your actual logo path
import { useNavigate } from "react-router-dom"; // For navigation

const AdminDashboard = () => {
  const navigate = useNavigate();
  
  
  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">Admin Dashboard</header>

      {/* Main Content */}
      <main className="dashboard-main">
        <h1 className="welcome-text">Welcome Admin</h1>
        <img src={logo} alt="Safe Zone Logo" className="dashboard-logo" />

        <div className="button-container">
          <button className="dashboard-btn" onClick={() => navigate("/PoliceStationRequest")}>Police Station Request</button>
          <button className="dashboard-btn" onClick={() => navigate("/AddCrimeCategory")}>Add Crime Category</button>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
