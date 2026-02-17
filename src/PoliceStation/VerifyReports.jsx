import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaExclamationTriangle } from "react-icons/fa";
import "./VerifyReports.css";

function VerifyReport() {
  const navigate = useNavigate();
const { id } = useParams();
console.log("ID:", id);
// agar dynamic route use karna ho

  // Dummy Data (baad me API se replace kar sakte ho)
  const report = {
    category: "Snatching",
    date: "20/8/2025",
    time: "3:20",
    description: "My phone got snatched",
    address: "Near Rwp Stadium",
    reporter: "Female"
  };

  return (
    <div className="verify-wrapper">
      <div className="verify-container">

        {/* Header */}
        <div className="verify-header">
          <FaArrowLeft 
            className="back-icon"
            onClick={() => navigate(-1)}
          />
          <h2>Verify Reports</h2>
        </div>

        {/* Content */}
        <div className="verify-content">
          <div className="verify-card">

            <FaExclamationTriangle className="alert-icon" />

            <div className="report-details">
              <p><strong>Category :</strong> {report.category}</p>
              <p><strong>Date :</strong> {report.date}</p>
              <p><strong>Time :</strong> {report.time}</p>
              <p><strong>Description :</strong> {report.description}</p>
              <p><strong>Address :</strong> {report.address}</p>
              <p><strong>Reporter :</strong> {report.reporter}</p>
            </div>

            <div className="verify-buttons">
              <button className="fake-btn">Fake</button>
              <button className="verify-btn">Verify</button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default VerifyReport;
