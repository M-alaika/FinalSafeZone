import React from "react";
import "../User/Signup.css";
import logo from "../assets/SafeZoneIcon.jpg"; // Replace with your actual logo path
import { useNavigate } from "react-router-dom"; // For navigation

const Signup = () => {
  const navigate = useNavigate();
  
  
  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">SignUp</header>

      {/* Main Content */}
      <main className="dashboard-main">
        <h1 className="welcome-text">Welcome to SafeZone</h1>
        <img src={logo} alt="Safe Zone Logo" className="dashboard-logo" />

        <div className="button-container">
          <button className="dashboard-btn" onClick={() => navigate("/SignupUser")}>Sign Up User</button>
          <button className="dashboard-btn" onClick={() => navigate("/SignupPolice")}>Sign Up Police</button>
        </div>
      </main>
    </div>
  );
};

export default Signup;
