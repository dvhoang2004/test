import React from "react";
import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import "./HeroContent.css";
import BrandLogo from "../BrandLogo/BrandLogo";

const HeroContent = ({ title, content, navLink }) => {
  return (
    <div className="hero-inner-content">
      <BrandLogo sizeScale={0.6} className="hero-logo-custom" />
      {title}
      {content}
      <Link to={navLink} className="hero-btn">
        Đặt lịch tư vấn <LuArrowRight className="hero-btn-arrow" />
      </Link>
    </div>
  );
};

export default HeroContent;
