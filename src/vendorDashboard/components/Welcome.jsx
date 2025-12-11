import React from "react";
import "../../App.css";

const Welcome = () => {
  const firmName = localStorage.getItem("firmName") || "Guest";

  return (
    <div className="welcomeSection">
      <div className="welcomeCard">
        <h1>Hello, {firmName}!</h1>
        <div className="landingImage">
          <img src="/assets/chef.jpg" alt="Welcome Chef" />
        </div>
        <p className="welcomeText">
          Manage your products, view analytics, and grow your business easily.
        </p>
        <div className="welcomeButtons">
          <button className="primaryBtn">Add Product</button>
          <button className="secondaryBtn">View All Products</button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
