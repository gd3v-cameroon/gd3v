import React, { useState, useEffect } from "react";
import "./style.css";

const Banner = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const bannerClosed = localStorage.getItem("bannerClosed");
    if (bannerClosed === "true") {
      setIsVisible(false);
    }
  }, []);

  const handleClose = (e) => {
    e.preventDefault();      // empêche la redirection
    e.stopPropagation();

    setIsClosing(true);

    setTimeout(() => {
      localStorage.setItem("bannerClosed", "true");
      setIsVisible(false);
    }, 300); // durée animation
  };

  if (!isVisible) return null;

  return (
    <div className={`banner-wrapper ${isClosing ? "closing" : ""}`}>
     
     <div className="banner">
        <div className="banner-content">
          Eschuul Mobile App is now available on the Play Store - Download and start learning smarter.</div>
        <span className="spacer"></span>
        <a
          href="https://eschuul.com"
          target="_blank"
          // rel="noopener noreferrer"
          className="link"
        >
          Download Now
        </a>
        <button className="banner-close" onClick={handleClose}>
          ✕
        </button>
     </div>
    </div>
  );
};

export default Banner;