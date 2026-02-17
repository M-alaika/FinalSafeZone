import React from "react";
import { FaArrowLeft, FaCalendarAlt, FaClock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";   // ✅ Added
import "./ReportCrime.css";

function ReportCrime() {

  const navigate = useNavigate();  // ✅ Added

  const handleBack = () => {
    navigate("/UserDashboard");  // 🔁 Change this path yourself
  };

  return (
    <div className="report-wrapper">
      <div className="report-container">
        
        {/* Header */}
        <div className="report-header">
          <FaArrowLeft className="back-icon" onClick={handleBack} /> {/* ✅ Added onClick */}
          <h2>Report Crime</h2>
        </div>

        {/* Form */}
        <form className="report-form">
          
          <div className="input-box">
            <select>
              <option>Category</option>
              <option>Snatching</option>
              <option>Murder</option>
              <option>Harassment</option>
              <option>Drug Related</option>
            </select>
          </div>

          <div className="input-box">
            <input type="text" placeholder="Location" />
          </div>

          <div className="input-box icon-box">
            <input type="date" />
            <FaCalendarAlt className="input-icon" />
          </div>

          <div className="input-box icon-box">
            <input type="time" />
            <FaClock className="input-icon" />
          </div>

          <div className="input-box">
            <textarea placeholder="Description"></textarea>
          </div>
                  {/* Gender Selection */}

<div className="gender-group">
  <h5>Gender:</h5>
  <label className="gender-option">
    <input type="radio" name="gender" value="male" />
    Male
  </label>

  <label className="gender-option">
    <input type="radio" name="gender" value="female" />
    Female
  </label>
</div>

          <button className="send-btn">Send</button>

        </form>
      </div>
    </div>
  );
}

export default ReportCrime;
