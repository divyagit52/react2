import React from "react";
import "./Wbs.css";

const Wbs = () => {
  return (
    <div className="header-container">
      <div className="title">
        <div className="logo">
          <span className="ad">Ad</span>
          <span className="roil">ROIL</span>
        </div>
        <div className="box1">
          <ul className="nav-list">
            <li>Products</li>
            <li>Customers</li>
            <li>About</li>
            <li>Getting Started</li>
            <li>Resources</li>
            <li>
              <button className="try-btn">Try It Out</button>
            </li>
            <li>Login</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Wbs;
