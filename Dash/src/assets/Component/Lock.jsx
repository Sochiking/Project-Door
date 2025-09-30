import React from 'react'
import "./lock.css";
import image5 from "../Component/image5.avif"

const lock = () => {
  return (
    <div>
       
    <div class="unlo">
      <h1>Unlocking opportunity for <br />Dashers and businesses</h1>
    </div>
    

    <div class="goldhair">
      <div class="stda">
        <h1>Sign up to dash <br />and get paid</h1>
        <h3>
          Deliver with the #1 Food and Drink App in the U.S As a <br />delivery
          driver. you 'll make money and work on your <br />schedule. Sign up in
          minutes.
        </h3>
        <button>Becomes a dasher</button>
      </div>
      <div class="imgsect3">
        <img src={image5} width="550px" alt="" />
      </div>
    </div> 
    </div>
  )
}

export default lock