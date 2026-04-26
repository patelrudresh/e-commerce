import React from "react";
import "../../style/Item.css";

function Item() {
  return (
    <div className="item">

      <h1>New Arrivals</h1>
      <p>The only app in the market where it helps you communicate quick and easy</p>

      <div className="card-container">

        {/* ROW 1 */}
        <div className="item-card">
          <div className="text">
            <h3>Skinny cool jeans for him</h3>
            <p>Comfortable and trendy</p>
          </div>
          <img src="/item1.png" alt="" />
        </div>

        <div className="item-card">
          <div className="text">
            <h3>Curious yellow Boots</h3>
           
          </div>
          <img src="/item2.png" alt="" />
        </div>

        <div className="btn-group">
          <button className="view-more">+</button>
          <button className="view-more">View</button>
        </div>

        {/* ROW 2 */}
        <div className="item-card">
          <div className="text">
            <h3>All from 100% recycled cotton</h3>
            <p>The only app in the market where it helps you communicate quick and easy </p>
          </div>
          <img src="/item3.jpg" alt="" />
        </div>

        <div className="item-card">
          <div className="text">
            <h3>Wind Breakers</h3>
            
          </div>
          <img src="/item4.png" alt="" />
        </div>

        <div className="btn-group">
          <button className="view-more">+</button>
          <button className="view-more">View</button>
        </div>

      </div>

    </div>
  );
}

export default Item;