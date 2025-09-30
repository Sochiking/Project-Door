import React from "react";
import "./Conven.css";
import image4 from "./image4.avif";

const Conven = () => {
  return (
    <div>
      <div class="conven">
        <div class="conv">
          <h1>
            convenience <br />
            stores at your <br />
            doorstep
          </h1>
          <h3>
            Stock up on snacks, household essentials, candy, or <br />
            vitamins-all delivered in under an hour.
          </h3>
          <button>Shop Now</button>
        </div>
        <div class="imgsect2">
          <img src={image4} width="550px" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Conven;
