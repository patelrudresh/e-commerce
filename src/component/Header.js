import React from 'react'
import "../style/nav.css"
import { FaShoppingCart } from 'react-icons/fa'
function Header() {
  return (
     <nav className="navbar">
      <div className="nav-left">
        <img src="/logonav.png" alt="logo" className="logo" />
        <h2 className="title">Brunos Shopping </h2>
      </div>
      
         <div className="nav-right">
        <a href="#">Summer Shop</a>
        <a href="#">Categories</a>
        <a href="#">Tracking</a>
        <FaShoppingCart className="cart-icon" />
      </div>
     
    </nav>
  )
}

export default Header
