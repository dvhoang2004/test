import React from "react";

import Logo from "../../assets/logo.png";
import "./BrandLogo.css";

function BrandLogo({ sizeScale = 1, className = "" }) {
  const logoBgSize = 48 * sizeScale;
  const logoWidth = 25 * sizeScale;
  const logoHeight = 27 * sizeScale;
  const fontSize = 32 * sizeScale;

  return (
    <div className={`brand-logo align-center ${className}`}>
      <div
        className="logo-bg"
        style={{
          width: `${logoBgSize}px`,
          height: `${logoBgSize}px`,
        }}
      >
        <img
          src={Logo}
          alt="Logo"
          className="logo"
          style={{
            width: `${logoWidth}px`,
            height: `${logoHeight}px`,
          }}
        />
      </div>
      <h1
        className="name"
        style={{
          fontSize: sizeScale !== 1 ? `${fontSize}px` : undefined,
        }}
      >
        table
      </h1>
    </div>
  );
}

export default BrandLogo;
