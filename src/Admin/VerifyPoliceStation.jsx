import React from "react";
import "./VerifyPoliceStation.css";
import { useNavigate } from "react-router-dom";
// import { FaMapMarkerAlt } from "react-icons/fa";
  import { FaLocationDot } from "react-icons/fa6";



const VerifyPoliceStation = () => {
  const navigate = useNavigate();

  // Hardcoded sample data
  const station = {
    name: "Aabpara Police Station",
    phone: "0511234567",
    address: "6 Municipal Rd, G-6 Markaz, Islamabad",
  };

  return (
    <div className="vps-container">
      {/* Header */}
      <header className="vps-header">
        <span className="vps-back" onClick={() => navigate(-1)}>
          &#8592;
        </span>
        <span className="vps-title">Verify Police Station</span>
      </header>

      {/* Card */}
      <main className="vps-main">
        <div className="vps-card">
          <p>
            <strong>Station Name :</strong> {station.name}
          </p>
          <p>
            <strong>Phone :</strong> {station.phone}
          </p>
          <p>
            <strong>Address :</strong> {station.address}
          </p>

       <button className="vps-open-map">
  Open Map <FaLocationDot className="vps-map-icon" />
</button>

          <div className="vps-action-buttons">
            <button className="vps-reject">Reject</button>
            <button className="vps-approve">Approve</button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default VerifyPoliceStation;
