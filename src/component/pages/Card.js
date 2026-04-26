import React from 'react'
import '../../style/card.css'

function Card() {
  return (
    <div className="product-card">

      <div 
        className="image-box"
        
      >
        <button className="plus-btn">+</button>
        <img src="/item5.png" alt="" />
      </div>

      <div className="card-content">
        <h3>Product 1</h3>
        <p className="price">$29.99</p>
        <div className="rating">⭐⭐⭐⭐☆</div>
      </div>

    </div>
  )
}

export default Card