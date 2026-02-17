import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import img from "../assets/SafeZoneIcon.jpg";
import "./Login.css";

function Login() {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (role === "User") {
      navigate("/UserDashboard"); // navigate to User Dashboard
    } else if (role === "Admin") {
      navigate("/AdminDashboard"); // future admin route
    } else if (role === "Police") {
      navigate("/PoliceDashboard"); // future police route
    } else {
      alert("Please select a role!");
    }
  };

  return (
    <div className="main-wrapper">
      <div className="login-container">
        <img src={img} alt="Safe Zone" className="logo" />
        <h1 className="title">Welcome</h1>
        <p className="subtitle">Login</p>

        <div className="input-group">
          <input type="text" placeholder="Username" />
          <FaUser className="icon" />
        </div>

        <div className="input-group">
          <input type="password" placeholder="Password" />
          <FaLock className="icon" />
        </div>

        <div className="select-group">
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="">Select Role</option>
            <option value="Admin">Admin</option>
            <option value="User">User</option>
            <option value="Police">Police</option>
          </select>
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="signup-text">
          Don’t have an account? <Link to="/Signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
