import React from "react";
import "./Pass.css";
import image2 from "./image2.avif";

const Pass = () => {
  return (
    <div>
      <div class="dashpass">
        <div class="img-sect1">
          <img src={image2} width="600px" alt="" />
        </div>
        <div class="dpsis">
          <h1>
            DashPass is <br />
            delivery for less
          </h1>

          <p>
            Members get a $0 delivery fee on DashPass orders, 5% <br />
            back on pickup orders, and so much more. Plus, it's free <br />
            for 30 days.
          </p>

          <button>Get DashPass</button>
        </div>
      </div>
    </div>
  );
};

export default Pass;
