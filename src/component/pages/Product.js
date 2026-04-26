import React, { useRef } from "react";
import "../../style/product.css";

function Product() {

  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  return (
    <div className="product">

      {/* HEADER */}
      <div className="product-header">
        <h1>Our Product</h1>
        <div className="tabs">
          <span>Arrivals</span>
          <span>Popular</span>
          <span>Special Occasion</span>
        </div>
      </div>

      {/* SCROLL WRAPPER */}
      <div className="scroll-wrapper">

        {/* LEFT BUTTON */}


        {/* CARDS */}
        <div className="product-container" ref={scrollRef}>

          {/* CARD 2 */}
          <div className="product-card">
            <div className="image-box">
              <img src="/item5.png" alt="product" />
              <button className="plus-btn">+</button>
            </div>
            <div className="card-content">
              <h3>Product 1</h3>
              <p className="price">$25.99</p>
              <div className="rating">⭐⭐⭐⭐☆</div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="product-card">
            <div className="image-box" >
              <img src="/item5.png" alt="product" />
              <button className="plus-btn">+</button>
            </div>
            <div className="card-content">
              <h3>Product 1</h3>
              <p className="price">$25.99</p>
              <div className="rating">⭐⭐⭐⭐☆</div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="product-card">
            <div className="image-box" >
              <img src="/item7.png" alt="product" />
              <button className="plus-btn">+</button>
            </div>
            <div className="card-content">
              <h3>Product 1</h3>
              <p className="price">$29.99</p>
              <div className="rating">⭐⭐⭐⭐☆</div>
            </div>
          </div>


          {/* CARD 4 */}
          <div className="product-card">
            <div className="image-box" >
              <img src="/item5.png" alt="product" />
              <button className="plus-btn">+</button>
            </div>
            <div className="card-content">
              <h3>Product 6</h3>
              <p className="price">$17.99</p>
              <div className="rating">⭐⭐⭐⭐☆</div>
            </div>
          </div>

        <div className="product-card">
            <div className="image-box" >
              <img src="/item8.png" alt="product" />
              <button className="plus-btn">+</button>
            </div>
            <div className="card-content">
              <h3>Product 1</h3>
              <p className="price">$25.99</p>
              <div className="rating">⭐⭐⭐⭐☆</div>
            </div>
          </div>


        </div>
        <button className="scroll-btn left" onClick={scrollLeft}>
          &#60;
        </button> .....
        {/* RIGHT BUTTON */}
        <button className="scroll-btn right" onClick={scrollRight}>
          &#62;
        </button>

      </div>

    </div>
  );
}

export default Product;