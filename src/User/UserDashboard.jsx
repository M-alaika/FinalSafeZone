import React from "react";
import { FaPlus } from "react-icons/fa";
import UserNavigation from "./UserNavigation.jsx";
import { useNavigate } from "react-router-dom";

import "./UserDashboard.css";
import reportImg from "../assets/reportCrime.png";
import familyImg from "../assets/myFamily.png";

function UserDashboard() {
const navigate = useNavigate();

  const goToReportCrime = () => {
    navigate("/ReportCrime"); // Make sure you have this route
  };  
     const goToAddFamily = () => {
    navigate("/AddFamily"); // Make sure you have this route
  };  
  return (
    <div className="dashboard-wrapper">

      {/* Top Navigation Bar */}
      <UserNavigation />

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Report Crime */}
        <div className="card report-crime">
          <img src={reportImg} alt="Report Crime" />
          <button className="action-btn" onClick={goToReportCrime}>Report Crime</button>
        </div>

        {/* My Family */}
        <div className="card my-family">
          <img src={familyImg} alt="My Family" />
          <button className="action-btn" onClick={goToAddFamily}>Add Family <FaPlus /></button>
        </div>

        {/* SOS Button */}
        <button className="sos-btn" onClick={() => navigate("/SOS")}>SOS</button>
      </main>

    </div>
  );
}

export default UserDashboard;
