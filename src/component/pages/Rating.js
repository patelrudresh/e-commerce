import React from "react";
import "../../style/rating.css";

function Rating() {
  return (
    <div className="rating-section">

      {/* TOP */}
      <div className="rating-top">
        <h2>4.6 <span>Out of 5.0</span></h2>
        <div className="stars">⭐⭐⭐⭐☆</div>
      </div>

      {/* CARDS */}
      <div className="rating-cards">

        {/* CARD 1 */}
        <div className="r-card">

          <div className="card-header">
            <h3>My new way to shop!</h3>

            <div className="card-info">
              <span className="date">March 27</span>
              <span className="author">Molly Kemp</span>
            </div>
          </div>

          <div className="stars">⭐⭐⭐⭐☆</div>

          <p>
            The only app in the market where it helps you communicate quick and easy
            through an app at work.
          </p>

        </div>

        {/* CARD 2 */}
        <div className="r-card">

          <div className="card-header">
            <h3>So easy to order!</h3>

            <div className="card-info">
              <span className="date">April 15</span>
              <span className="author">Bear Smith</span>
            </div>
          </div>

          <div className="stars">⭐⭐⭐⭐⭐</div>

          <p>
            The only app in the market where it helps you communicate quick and easy
            through an app at work.
          </p>

        </div>

        {/* CARD 3 */}
        <div className="r-card">

          <div className="card-header">
            <h3>My fiance’s favorite shop</h3>

            <div className="card-info">
              <span className="date">May 01</span>
              <span className="author">Jenna Sels</span>
            </div>
          </div>

          <div className="stars">⭐⭐⭐⭐☆</div>

          <p>
            The only app in the market where it helps you communicate quick and easy
            through an app at work.
          </p>

        </div>

        {/* CARD 4 */}
        <div className="r-card">

          <div className="card-header">
            <h3>New style new me!</h3>

            <div className="card-info">
              <span className="date">March 10</span>
              <span className="author">Sara Molls</span>
            </div>
          </div>

          <div className="stars">⭐⭐⭐⭐⭐</div>

          <p>
            The only app in the market where it helps you communicate quick and easy
            through an app at work.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Rating;