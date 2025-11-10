// src/components/AboutBank.js
import React from "react";
import "./AboutBank.css";
import img1 from "../images/image1.png";   
import img2 from "../images/image2.png";
import img3 from "../images/image3.png";
import img4 from "../images/image4.png";
import img5 from "../images/image5.png";

function AboutBank() {
  const images = [img1, img2, img3, img4, img5];
  return (
    <div className="about-bank-container">
      <h2>About Finserve Bank</h2>
      <p className="about-bank-desc">
        Our bank has a proud history of digital-first innovation.<br />
        Here are some glimpses of our journey, clients, and operations!
      </p>
      <div className="about-image-gallery">
        {images.map((img, idx) => (
          <img src={img} alt={`about${idx+1}`} key={idx} className="about-img" />
        ))}
      </div>
    </div>
  );
}
export default AboutBank;
