import React from "react";
import "../../style/about.css";

function About() {
  return (
    <div className="about">

      <h1>OUR VISION</h1>
      <p>The only app in the market where it helps you communicate quick and easy</p>

      <div className="about-container">

        {/* LEFT COLUMN */}
        <div className="column">
          <div
            className="about-card"
            style={{ backgroundImage: "url('/img1.png')" }}
          ></div>

          <div
            className="about-card"
            style={{ backgroundImage: "url('/img2.png')" }}
          >
            <h3>Fashion for everyone</h3>
            <p>The only app in the market where it helps you communicate quick</p>
          </div>
        </div>

        {/* CENTER BIG CARD */}
        <div
          className="about-big-card"
          style={{ backgroundImage: "url('/img3.png')" }}
        >
          <button className="btn">View</button>
        </div>

        {/* RIGHT COLUMN */}
        <div className="column">
          <div
            className="about-card"
            style={{ backgroundImage: "url('/img3.png')" }}
          >
            <h3>No such thing as expensive</h3>
            <p>The only platform that sells things for the lowest market value for you!</p>
          </div>

          <div
            className="about-card"
            style={{ backgroundImage: "url('/img1.png')" }}
          ></div>
        </div>

      </div>
                       <button className="btn1"> View Prouct</button>
    </div>
  );
}

export default About;