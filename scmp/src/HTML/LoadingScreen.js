import React from "react";
import "../CSS/LoadingScreen.css";

const LoadingScreen = () => {
  return (
    <div className="loading-container">
      <div className="logo-circle">
        <img
          src="image.png"
          alt="Logo"
          className="logo-image"
        />
      </div><br></br>

      <h1 style={{'color': "white"}}>Smart Complaint Management System</h1>

      <div className="loader"></div>
    </div>
  );
};

export default LoadingScreen;