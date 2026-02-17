import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";

// Fix default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

function LocationMarker({ setPosition }) {
  const [position, setLocalPosition] = useState(null);

  useMapEvents({
    click(e) {
      setLocalPosition(e.latlng);
      setPosition(e.latlng);

      console.log("Police Station Location:");
      console.log("Latitude:", e.latlng.lat);
      console.log("Longitude:", e.latlng.lng);
    },
  });

  return position === null ? null : <Marker position={position} />;
}

function StationLocation() {
  const [position, setPosition] = useState(null);

  return (
    <div>
      <MapContainer
        center={[33.6844, 73.0479]} // Islamabad default
        zoom={13}
        style={{ height: "500px", width: "100%" }}
      >
        <TileLayer
          attribution='© OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker setPosition={setPosition} />
      </MapContainer>

      {position && (
        <div style={{ marginTop: "10px" }}>
          <strong>Selected Location:</strong> <br />
          Latitude: {position.lat} <br />
          Longitude: {position.lng}
        </div>
      )}
    </div>
  );
}

export default StationLocation;
