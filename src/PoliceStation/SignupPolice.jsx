import React from "react";
import { Link } from "react-router-dom";
import { FaUser, FaLock, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import logo from "../assets/SafeZoneIcon.jpg"; // change if name different
import "./SignupPolice.css";

function SignupPolice() {
  return (
    <div className="police-signup-wrapper">
      <div className="police-signup-container">

        {/* Logo */}
        <img src={logo} alt="Safe Zone" className="police-logo" />

        {/* Title */}
        <h2 className="police-title">Sign Up Police</h2>

        {/* Station Name */}
        <div className="input-group">
          <input type="text" placeholder="Station name" />
          <FaUser className="icon" />
        </div>

        {/* Password */}
        <div className="input-group">
          <input type="password" placeholder="Password" />
          <FaLock className="icon" />
        </div>

        {/* Phone */}
        <div className="input-group">
          <input type="tel" placeholder="Phone No" />
          <FaPhone className="icon" />
        </div>

        {/* Open Map Button */}
        <button className="map-btn">
         <Link to="/StationLocation">Open Map</Link> <FaMapMarkerAlt className="map-icon" />
        </button>

        {/* Sign Up Button */}
        <button className="signup-btn">
          Sign Up
        </button>

        {/* Login Link */}
        <p className="signup-text">
          Already Account? <Link to="/Login">Click Here</Link>
        </p>

      </div>
    </div>
  );
}

export default SignupPolice;
