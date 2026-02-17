import React from "react";
import { useNavigate } from "react-router-dom";
import reportImg from "../assets/reportCrime.png"; // apni image ka naam yahan set karein
import "../PoliceStation/PoliceDashboard.css";

function PoliceDashboard() {
  const navigate = useNavigate();

  return (
    <div className="police-wrapper">
      <div className="police-container">

        {/* Header */}
        <div className="police-header">
          <h2>Police Dashboard</h2>
        </div>

        {/* Content */}
        <div className="police-content">
          <h3 className="welcome-text">Welcome Police Admin</h3>

          <div className="report-image-box">
            <img src={reportImg} alt="Report" />
          </div>

          <button 
            className="police-btn"
            onClick={() => navigate("/ViewAllReports")}
          >
            View Reports
          </button>

        
        </div>

      </div>
    </div>
  );
}

export default PoliceDashboard;
