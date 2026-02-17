import React from "react";
import "./TextBox.css";

const TextBox = ({ placeholder, type = "text", icon }) => {
  return (
    <div className="textbox-container">
      <input
        type={type}
        placeholder={placeholder}
        className="textbox-input"
      />
      <span className="textbox-icon">{icon}</span>
    </div>
  );
};

export default TextBox;
