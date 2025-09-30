import React from "react";
import "./Door.css";

const Door = () => {
  return (
    <div>
      <div className="hero">
        <div className="navbar">
          <div className="buttons">
            <button className="btn">Sign In</button>
            <button className="btn signup">Sign Up</button>
          </div>
        </div>

        <div className="door">
          <img src="doordash-svgrepo-com.svg" alt="" width="50px" />
          <h2>DOORDASH</h2>
        </div>
        <div className="content">
          <h1>$0 DELIVERY FEE ON FIRST ORDER</h1>
          <div className="input-box">
            <input type="text" placeholder="Enter delivery address" />
            <button className="go-button">➔</button>
          </div>
          <div className="location-box">
            <p>
              <strong>Sign in for saved address</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Door;
