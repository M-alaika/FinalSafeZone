import React from 'react';
import UserNavigation from "./UserNavigation.jsx";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet + React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

function SafeTravel() {
    // Rawalpindi coordinates (CMH aur 6th Road k darmiyan ka center)
    const position = [33.6100, 73.0700]; 

    return (
        <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
            <UserNavigation />
            
            <div style={{ padding: "10px", backgroundColor: "#f0f0f0" }}>
                <h2 style={{ margin: 0, fontSize: "1.2rem", color: "#1a73e8" }}>Safe Travel</h2>
                <div style={{ fontSize: "0.9rem", marginTop: "5px" }}>
                    <strong>From:</strong> CMH Rawalpindi <br/>
                    <strong>To:</strong> 6th Road Metro Station
                </div>
            </div>

            {/* Map Container */}
            <div style={{ flex: 1, width: "100%" }}>
                <MapContainer 
                    center={position} 
                    zoom={13} 
                    style={{ height: "100%", width: "100%" }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    
                    {/* Marker for CMH */}
                    <Marker position={[33.5891, 73.0612]}>
                        <Popup>Starting Point: CMH Rawalpindi</Popup>
                    </Marker>

                    {/* Marker for 6th Road */}
                    <Marker position={[33.6351, 73.0763]}>
                        <Popup>Destination: 6th Road Metro Station</Popup>
                    </Marker>
                </MapContainer>
            </div>
        </div>
    );
}

export default SafeTravel;