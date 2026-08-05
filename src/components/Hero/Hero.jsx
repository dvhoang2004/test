import React, { useState, useEffect } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import "./Hero.css";
import HeroImage from "../../assets/hero.png";
import HeroMobile from "../../assets/hero-mobile.png";
import HeroContent from "./HeroContent";

const HERO_CONTENT = [
  {
    id: 0,
    title: (
      <h1 className="hero-title">
        Quản lý dễ dàng,
        <br /> bán hàng hiệu quả
      </h1>
    ),
    content: (
      <p className="hero-text">
        Chào mừng bạn đến với Xứ sở thần tiên. Lorem ipsum dolor sit amet,
        consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
        et dolore magna aliqua.
      </p>
    ),
    navLink: "/",
  },
  {
    id: 1,
    title: (
      <h1 className="hero-title">
        Hero title 2,
        <br /> Hero title 2
      </h1>
    ),
    content: (
      <p className="hero-text">
        Chào mừng bạn đến với Xứ sở thần tiên. Lorem ipsum dolor sit amet,
        consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
        et dolore magna aliqua.
      </p>
    ),
    navLink: "/",
  },
  {
    id: 2,
    title: (
      <h1 className="hero-title">
        Hero title 3,
        <br /> Hero title 2
      </h1>
    ),
    content: (
      <p className="hero-text">
        Chào mừng bạn đến với Xứ sở thần tiên. Lorem ipsum dolor sit amet,
        consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
        et dolore magna aliqua.
      </p>
    ),
    navLink: "/",
  },
  {
    id: 3,
    title: (
      <h1 className="hero-title">
        Hero title 4,
        <br /> Hero title 4
      </h1>
    ),
    content: (
      <p className="hero-text">
        Chào mừng bạn đến với Xứ sở thần tiên. Lorem ipsum dolor sit amet,
        consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
        et dolore magna aliqua.
      </p>
    ),
    navLink: "/",
  },
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 800);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 800);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? HERO_CONTENT.length - 1 : prev - 1,
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === HERO_CONTENT.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <div className="hero-wrapper">
      <div className="hero-container">
        {isMobile ? (
          <img src={HeroMobile} alt="Hero Background" className="hero-bg-img" />
        ) : (
          <img src={HeroImage} alt="Hero Background" className="hero-bg-img" />
        )}

        <div
          className="hero-track"
          style={{
            transform: !isMobile
              ? `translateX(-${currentIndex * 100}%)`
              : "none",
          }}
        >
          {HERO_CONTENT.map((item, index) => {
            if (isMobile && index !== currentIndex) return null;

            return (
              <div className="hero-slide-item" key={item.id}>
                <HeroContent
                  title={item.title}
                  content={item.content}
                  navLink={item.navLink}
                />
              </div>
            );
          })}
        </div>

        {/* Next/Prev navigation buttons */}
        <button className="hero-arrow-btn left" onClick={prevSlide}>
          <LuChevronLeft size={24} />
        </button>
        <button className="hero-arrow-btn right" onClick={nextSlide}>
          <LuChevronRight size={24} />
        </button>
      </div>

      {/* Pagination */}
      <div className="hero-pagination">
        {HERO_CONTENT.map((item, index) => (
          <div
            key={item.id}
            className={`pagination-bar ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
