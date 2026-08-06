import React, { useState, useRef, useEffect } from "react";
import { LuChevronDown } from "react-icons/lu";

import "./FeatureShowcase.css";
import { CONTENT, FEATURES } from "./mockData.jsx";

const FeatureShowcase = () => {
  const [isActiveFeature, setIsActiveFeature] = useState(0);
  const [activeCategory, setActiveCategory] = useState(0);
  const [featureOpen, setFeatureOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);

  const featureDropdownRef = useRef(null);
  const categoryDropdownRef = useRef(null);

  const currentCategories = CONTENT[isActiveFeature].categories;
  const current = currentCategories[activeCategory];
  const activeFeatureData = FEATURES[isActiveFeature];

  const handleFeatureChange = (id) => {
    setIsActiveFeature(id);
    setActiveCategory(0);
    setFeatureOpen(false);
  };

  const handleCategoryChange = (idx) => {
    setActiveCategory(idx);
    setCategoryOpen(false);
  };

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        featureDropdownRef.current &&
        !featureDropdownRef.current.contains(e.target)
      ) {
        setFeatureOpen(false);
      }
      if (
        categoryDropdownRef.current &&
        !categoryDropdownRef.current.contains(e.target)
      ) {
        setCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="feature-showcase-container">
      <header>
        <div className="header-badge">LONG SUBTITLE</div>
        <h1 className="header-title">Everything You Need</h1>
        <p className="header-description">
          Improve speed of service, boost kitchen efficiency, and drive repeat
          business with a restaurant management solution that offers everything
          you need to maximize profits and offer an unparalleled guest
          experience – all in one place.
        </p>
      </header>

      <div className="showcase-card">
        {/* Desktop tabs */}
        <div className="features align-center desktop-only-block">
          {FEATURES.map((item) => (
            <div
              key={item.id}
              className={`feature ${item.id === isActiveFeature ? "active" : ""} align-center`}
              onClick={() => handleFeatureChange(item.id)}
            >
              {item.icon}
              <p className="feature-subtilte">{item.subTitle}</p>
              {item.badge && <p className="feature-badge">NEW</p>}
            </div>
          ))}
        </div>

        {/* Mobile feature dropdown */}
        <div
          className="mobile-dropdown feature-dropdown"
          ref={featureDropdownRef}
        >
          <div
            className="feature active dropdown-trigger"
            onClick={() => setFeatureOpen((v) => !v)}
          >
            {activeFeatureData.icon}
            <p className="feature-subtilte">{activeFeatureData.subTitle}</p>
            {activeFeatureData.badge && <p className="feature-badge">NEW</p>}
            <LuChevronDown
              size={16}
              className={`chevron ${featureOpen ? "open" : ""}`}
            />
          </div>

          {featureOpen && (
            <div className="features dropdown-list-wrapper">
              {FEATURES.map((item) => (
                <div
                  key={item.id}
                  className={`feature ${item.id === isActiveFeature ? "active" : ""}`}
                  onClick={() => handleFeatureChange(item.id)}
                >
                  {item.icon}
                  <p className="feature-subtilte">{item.subTitle}</p>
                  {item.badge && <p className="feature-badge">NEW</p>}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="showcase-content">
          <div className="showcase-left">
            {/* Mobile category dropdown */}
            <div
              className="mobile-dropdown category-dropdown"
              ref={categoryDropdownRef}
            >
              <div
                className="category-item-label active dropdown-trigger"
                onClick={() => setCategoryOpen((v) => !v)}
              >
                <span>{current.name}</span>
                <LuChevronDown
                  size={16}
                  className={`chevron ${categoryOpen ? "open" : ""}`}
                />
              </div>

              {categoryOpen && (
                <ul className="category-list dropdown-list-wrapper">
                  {currentCategories.map((cat, idx) => (
                    <li
                      key={cat.id}
                      className={`category-item-label ${idx === activeCategory ? "active" : ""}`}
                      onClick={() => handleCategoryChange(idx)}
                    >
                      {cat.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Title + description — mobile */}
            <div className="showcase-title-row mobile-only-block">
              <span className="accent-bar" />
              <div className="category-item-content">
                <h3 className="showcase-title">{current.name}</h3>
                <p className="showcase-description">{current.description}</p>
              </div>
            </div>

            {/* Desktop list  */}
            <ul className="category-list desktop-only-block">
              {currentCategories.map((cat, idx) => {
                const isActive = idx === activeCategory;
                return (
                  <li
                    key={cat.id}
                    className={`category-item ${isActive ? "active" : ""}`}
                    onClick={() => setActiveCategory(idx)}
                  >
                    {isActive ? (
                      <div className="category-item-expanded">
                        <span className="accent-bar" />
                        <div className="category-item-content">
                          <h3 className="showcase-title">{cat.name}</h3>
                          <p className="showcase-description">
                            {cat.description}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <span className="category-item-label">{cat.name}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="showcase-right">
            <div className="showcase-image-wrapper">
              <img
                src={current.image}
                alt={current.name}
                className="showcase-image"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureShowcase;
