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
      <a
        href="https://eschuul.com"
        target="_blank"
        rel="noopener noreferrer"
        className="banner"
      >
        <div className="banner-content">
          Click here to start building your virtual school.
        </div>

        <button className="banner-close" onClick={handleClose}>
          ✕
        </button>
      </a>
    </div>
  );
};

export default Banner;