import React from "react";
import "./AddCrimeCategory.css";
import { useNavigate } from "react-router-dom";
import handcuffImg from "../assets/AddCrime.png"; 

const AddCrimeCategory = () => {
  const navigate = useNavigate();

  return (
    <div className="acc-container">
      {/* Header */}
      <header className="acc-header">
        <span className="acc-back" onClick={() => navigate(-1)}>
          &#8592;
        </span>
        <span className="acc-title">Add Crime Category</span>
      </header>

      {/* Main Content */}
      <main className="acc-main">
        {/* Handcuff Image */}
        <div className="acc-icon">
          <img src={handcuffImg} alt="Handcuff Icon" />
        </div>

        {/* Input Section */}
        <div className="acc-form-group">
          <label>Category :</label>
          <input
            type="text"
            placeholder="Snatching"
            className="acc-input"
          />
        </div>

        {/* Add Button */}
        <button className="acc-button">Add</button>
      </main>
    </div>
  );
};

export default AddCrimeCategory;
