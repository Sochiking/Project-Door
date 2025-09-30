import React from 'react'
import './Every.css'
import image1 from '../Component/image1.avif'

const Every = () => {
  return (
    <div>
    
    <div className="evertn">
      <div className="every">
        <h1>Everything you <br />crave, delivered.</h1>

        <h3>Your favorite local restaurant</h3>

        <p>
          Get a slice of pizza or the whole pie delivered, or pick <br />up
          house lo mein from the chinese takeout spot you've <br />been meaning
          to try.
        </p>

        <button>Find restarts</button>
      </div>
      <div className="img-sect">
        <img src={image1} width="550px" alt="" />
      </div>
    </div>
    </div>
  )
}

export default Every