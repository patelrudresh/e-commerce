import React from "react";
import "../style/footer.css";

import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <div className="footer">

      {/* TOP SECTION */}
      <div className="footer-top">

        {/* LEFT */}
        <div className="footer-left">
           <img src="/logonav.png" alt="logo" className="logo" />
          <h2> Brunos Shopping</h2>
          <p>The only clothing shop you need</p>
        </div>

        {/* PRODUCTS */}
        <div className="footer-col">
          <h3>Products</h3>
          <p>Spring</p>
          <p>Specials</p>
          <p>Designer</p>
          <p>Make your own</p>
        </div>

        {/* RESOURCES */}
        <div className="footer-col">
          <h3>Resources</h3>
          <p>Report Issue</p>
          <p>Blog</p>
          <p>Newsletter</p>
          <p>Careers</p>
        </div>

        {/* SOCIAL */}
        <div className="footer-col">
          <h3>Social</h3>
          <p>Community</p>
          <p>Twitter / X</p>
          <p>Facebook</p>
          <p>Instagram</p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">

        <p>
          ©2024 Brunos Shopping - all rights reserved made with Figma and free for you
        </p>

        <div className="social-icons">
          <FaTwitter />
          <FaFacebook />
          <FaInstagram />
        </div>

      </div>

    </div>
  );
}

export default Footer;