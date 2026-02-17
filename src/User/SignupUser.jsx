import React from "react";
import { Link } from "react-router-dom";
import { FaUser, FaLock, FaIdCard, FaPhone, FaEnvelope } from "react-icons/fa";
import img from "../assets/SafeZoneIcon.jpg";
import "./SignupUser.css";

function SignupUser() {
  return (
    <div className="signup-wrapper">
      <div className="signup-container">

        {/* Logo */}
        <img src={img} alt="Safe Zone" className="signup-logo" />

        {/* Title */}
        <h2 className="signup-title">Sign Up User</h2>

        {/* Username */}
        <div className="input-group">
          <input type="text" placeholder="Username" />
          <FaUser className="icon" />
        </div>

        {/* Password */}
        <div className="input-group">
          <input type="password" placeholder="Password" />
          <FaLock className="icon" />
        </div>

        {/* CNIC */}
        <div className="input-group">
          <input type="text" placeholder="CNIC" />
          <FaIdCard className="icon" />
        </div>

        {/* Phone No */}
        <div className="input-group">
          <input type="tel" placeholder="Phone No" />
          <FaPhone className="icon" />
        </div>

        {/* Email */}
        <div className="input-group">
          <input type="email" placeholder="Email" />
          <FaEnvelope className="icon" />
        </div>

        {/* Gender */}
        {/* Gender Selection */}
<div className="gender-group">
  <label className="gender-option">
    <input type="radio" name="gender" value="male" />
    Male
  </label>

  <label className="gender-option">
    <input type="radio" name="gender" value="female" />
    Female
  </label>
</div>

        {/* Sign Up Button */}
        <button className="signup-btn">Sign Up</button>

        {/* Already Account Link */}
        <p className="signup-text">
          Already Account? <Link to="/">Click Here</Link>
        </p>

      </div>
    </div>
  );
}

export default SignupUser;
