import React from "react";
import { FaArrowLeft, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./AddFamily.css";

function AddFamily() {
  const navigate = useNavigate();

  // Go back to dashboard
  const handleBack = () => {
    navigate("/UserDashboard"); // <-- change path as needed
  };

  // Navigate to "Add New Family Member" screen
  const handleAdd = () => {
    navigate("/AddNewFamily"); // <-- change path as needed
  };

  return (
    <div className="family-wrapper">
      <div className="family-container">

        {/* Header */}
        <div className="family-header">
          <FaArrowLeft className="back-icon" onClick={handleBack} />
          <h2>Add Family Member</h2>
        </div>

        {/* Members List */}
        <div className="family-list">

          {/* Card 1 */}
          <div className="family-card">
            <p><strong>Name</strong> Ali</p>
            <p><strong>Number</strong> 03445769009</p>
            <p><strong>Priority</strong> 1</p>
            <p><strong>Relation</strong> Father</p>
          </div>

          {/* Card 2 */}
          <div className="family-card">
            <p><strong>Name</strong> Uzma</p>
            <p><strong>Number</strong> 03424749909</p>
            <p><strong>Priority</strong> 3</p>
            <p><strong>Relation</strong> Sister</p>
          </div>

          {/* Card 3 */}
          <div className="family-card">
            <p><strong>Name</strong> Abdullah</p>
            <p><strong>Number</strong> 03444769349</p>
            <p><strong>Priority</strong> 2</p>
            <p><strong>Relation</strong> Brother</p>
          </div>

        </div>

        {/* Floating Plus Button */}
        <button className="floating-btn" onClick={handleAdd}>
          <FaPlus />
        </button>

      </div>
    </div>
  );
}

export default AddFamily;
