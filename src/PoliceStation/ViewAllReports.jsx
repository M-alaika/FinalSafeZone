import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "../PoliceStation/ViewAllReports.css";

function ViewAllReports() {
  const navigate = useNavigate();

  const reports = [
    { id: 1, category: "Snatching", address: "Near Rwp Stadium" },
    { id: 2, category: "Murder", address: "6th Road" },
    { id: 3, category: "Snatching", address: "Dhok Chaudhary" },
    { id: 4, category: "Snatching", address: "Near Rwp Stadium" },
  ];

  return (
    <div className="reports-wrapper">
      <div className="reports-container">

        {/* Header */}
        <div className="reports-header">
          <FaArrowLeft 
            className="back-icon"
            onClick={() => navigate(-1)}
          />
          <h2>All Reports</h2>
        </div>

        {/* Reports List */}
        <div className="reports-content">
          {reports.map((report) => (
            <div 
              key={report.id} 
              className="report-card"
              
              onClick={() => navigate(`/report/${report.id}`)}
            >
              <div className="report-info">
                <p><strong>Category :</strong> {report.category}</p>
                <p><strong>Address :</strong> {report.address}</p>
              </div>

              <FaArrowRight className="forward-icon" />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default ViewAllReports;
