import React from "react";
import "../Admin/PoliceStationRequest.css";
import { useNavigate } from "react-router-dom"; // For back navigation

const PoliceStationRequests = () => {
  const navigate = useNavigate();

  // Sample hardcoded data (Pakistani police stations)
  const policeStations = [
    {
      name: "Aabpara Police Station",
      address: "6 Municipal Rd, G-6 Markaz, Islamabad",
    },
    {
      name: "Bani Gala Police Station",
      address: "Chakshazad, Park Road, Islamabad",
    },
    {
      name: "Model Police Station",
      address: "Jinnah Super Market, Islamabad",
    },
  ];

  return (
    <div className="psr-container">
      {/* Header */}
      <header className="psr-header">
        <span className="psr-back" onClick={() => navigate(-1)}>
          &#8592;
        </span>
        <span className="psr-title">View Police Station Request</span>
      </header>

      {/* Cards */}
      <main className="psr-main">
        {policeStations.map((station, index) => (
          <div key={index} className="psr-card">
            <div className="psr-card-text">
              <p>
                <strong>Station name :</strong> {station.name}
              </p>
              <p>
                <strong>Address :</strong> {station.address}
              </p>
            </div>
            <div className="psr-card-arrow" onClick={() => navigate("/VerifyPoliceStation")}>&#8594;</div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default PoliceStationRequests;
