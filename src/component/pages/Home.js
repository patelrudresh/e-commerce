import React from "react";
import "../../style/home.css";

function Home() {
  return (
    <div className="home">

      {/* LEFT */}
      <div className="home-left">
        <h1>Shopping Is the Best Brunos</h1>
        <p>
          The only app in the market where it helps you communicate quick and 
          easy through an app at work.
        </p>
        <button className="view-btn">View Product</button>
      </div>

      {/* RIGHT */}
      <div className="home-right">
        <img src="/ladki_mainbanner.png" alt="shopping" className="main-img" />

        {/* CARD */}
        <div className="card">
          <img src="/top.jpg" alt="product" className="card-img" />

          <div className="card-content">
            <h3>Purple Top</h3>
            <p className="price">$29.99</p>
            <p className="rating">⭐⭐⭐⭐☆</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;