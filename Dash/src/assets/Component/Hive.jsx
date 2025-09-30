import React, { useState } from "react";
import "./Hive.css";

const Hive = () => {
  // 1. Use the useState hook to manage the component's state.
  // 'isExpanded' will be true or false.
  const [isExpanded, setIsExpanded] = useState(false);

  // 2. Create a function to handle the button click.
  // This function updates the state, causing the component to re-render.
  const toggleVisibility = () => {
    setIsExpanded(!isExpanded);
  };

  // 3. Define a style object that will be conditionally applied.
  // This is a clean way to apply styles based on the state.
  const moreItemsStyle = {
    display: isExpanded ? "list-item" : "none",
  };

  return (
    <div>
      {/* Changed 'class' to 'className' for JSX compatibility */}
      <div className="gtmr">
        <h1>Get more from your neighborhood</h1>
      </div>

      <div className="tabs">
        <button className="tab active">Top Cities</button>
        <button className="tab">Top Cuisines</button>
        <button className="tab">Top Chains</button>
      </div>
      <div className="contner">
        <div className="colu">
          <ul className="city-list">
            <li>
              <a href="#">New York</a>
            </li>
            <li>
              <a href="#">Chicago</a>
            </li>
            <li>
              <a href="#">San Diego</a>
            </li>
            <li>
              <a href="#">Seattle</a>
            </li>
            {/* 4. Apply the conditional style to the 'more' items */}
            <li className="more" style={moreItemsStyle}>
              <a href="#">Vancouver, BC</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Tallahassee</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Tulsa</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Jacksonville</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Birmingham</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">All Cities</a>
            </li>
          </ul>
        </div>

        <div className="colu">
          <ul className="city-list">
            <li>
              <a href="#">Los Angeles</a>
            </li>
            <li>
              <a href="#">Houston</a>
            </li>
            <li>
              <a href="#">Las Vegas</a>
            </li>
            <li>
              <a href="#">Atlanta</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Miami</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Bend</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Austin</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Colorado Springs</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">New Orleans</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Victoria</a>
            </li>
          </ul>
        </div>

        <div className="colu">
          <ul className="city-list">
            <li>
              <a href="#">Toronto</a>
            </li>
            <li>
              <a href="#">Brooklyn</a>
            </li>
            <li>
              <a href="#">San Francisco</a>
            </li>
            <li>
              <a href="#">Queens</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">San Antonio</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Kamloops</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Salt Lake City</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Wilmington</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Lexington</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Columbia</a>
            </li>
          </ul>
        </div>

        <div className="colu">
          <ul className="city-list">
            <li>
              <a href="#">Orlando</a>
            </li>
            <li>
              <a href="#">Scottsdale</a>
            </li>
            <li>
              <a href="#">Milwaukee</a>
            </li>
            <li>
              <a href="#">Huntsville</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Augusta</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Pittsburgh</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Des Moines</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Christchurch</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Ft. Worth</a>
            </li>
            <li className="more" style={moreItemsStyle}>
              <a href="#">Quebec City</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="toggle-contner">
        {/* 5. Attach the event handler directly to the button with onClick */}
        <button id="toggleButton" onClick={toggleVisibility}>
          {/* 6. Use a ternary operator to change the text and icon based on state */}
          <span className="toggle-text">
            {isExpanded ? "See less" : "See more"}
          </span>
          <span className="toggle-icon">
            {isExpanded ? <>&#9650;</> : <>&#9660;</>}
          </span>
        </button>
      </div>
    </div>
  );
};

export default Hive;