import React from 'react'
import './Dash.css'
import iphone from '../Component/iphone.svg'
import ScootScoot from '../Component/ScootScoot.svg'
import Storefront from '../Component/Storefront.svg'

const Dash = () => {
  return (
    <div>
       
    <div className="colum">
      <div className="colo">
        <div className="become">
          <img src={ScootScoot} alt="" />
          <h1>Become a <br />Dasher</h1>
        </div>
        <div className="asa">
          <h4>
            As a delivery driver, <br />money and work on your <br />schedule.
            Sign up in minutes.
          </h4>
        </div>
        <div className="star">
          <a href="">Start earning ➔</a>
        </div>
      </div>
      <div className="bcam">
        <div className="huzz">
          <img src={Storefront} alt="" />
          <h1>Become a <br />Merchant</h1>
        </div>
        <div className="attr">
          <h4>
            Attract new customers and <br />grow sales, starting with 0%
            <br />Commissions for up to 30 days.
          </h4>
        </div>
        <div className="doda">
          <a href="">Sign up for DoorDash ➔</a>
        </div>
      </div>
      <div className="gttb">
        <div className="ddex">
          <img src={iphone} alt="" width="150px" />
          <h1>Get the best <br />DoorDash <br />experience</h1>
        </div>
        <div className="expr">
          <h4>
            Experience the best your <br />neighborhood has to offer, all
            <br />in one app.
          </h4>
        </div>
        <div className="gett">
          <a href="">Get the app ➔</a>
        </div>
      </div>
    </div> 
    </div>
  )
}

export default Dash