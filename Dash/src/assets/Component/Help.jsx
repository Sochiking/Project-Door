import React from "react";
import "./Help.css";
import beauty1 from "../Component/beauty1.avif";
import beauty2 from "../Component/beauty2.avif";
import beauty3 from "../Component/beauty3.avif";
import beauty4 from "../Component/beauty4.avif";

const Help = () => {
  return (
    <div>
      <div class="helping">
        <h1>
          Helping you with to-dos and <br />
          gifting
        </h1>
      </div>

      <div class="contt">
        <div class="cott">
          <img src={beauty1} width="530px" alt="" />
          <h1>
            Beauty essentials from top <br />
            brands
          </h1>
          <p>
            Get all your beauty and self-care needs delivered at home or
            on-the-go
          </p>
          <button>Shop beauty</button>
        </div>
        <div class="flowe">
          <img src={beauty2} width="530px" alt="" />
          <h1>Flowers for any occasion</h1>
          <p>
            Shop hand-picked and thoughtfully-arranged blooms from florists near
            you.
          </p>
          <button>Send Flowers</button>
        </div>
      </div>

      <div class="drink">
        <div class="resto">
          <img src={beauty3} width="530px" alt="" />
          <h1>Restock the minibar</h1>
          <p>
            Hosting a get-together or need or need a special cocktail
            ingredients? Get <br />
            liquor, beer, mixers, champagne and wine delivered fast.*
          </p>
          <button>Stop Alchohol</button>
          <p>*Must be 21+. Enjoy responsibly.</p>
        </div>

        <div class="pets">
          <img src={beauty4} width="530px" alt="" />
          <h1>
            What your pets need, and <br />
            want
          </h1>
          <p>
            Finally, something cat people and dog people agree on-pet supplies
            <br />
            delivery. Shop pet food, chew toys, and even costumes.
          </p>
          <button>Get Pet Supplies</button>
        </div>
      </div>
    </div>
  );
};

export default Help;
