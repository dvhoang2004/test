import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LuChevronDown,
  LuChevronUp,
  LuArrowRight,
  LuMenu,
  LuX,
} from "react-icons/lu";

import "./Navbar.css";
import Logo from "../../assets/logo.png";
import NavDropDown from "./NavDropDown";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const [showDropDown, setShowDropDown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const closeMobileMenu = () => setShowMobileMenu(false);

  return (
    <nav className="align-center navbar">
      <div className="brand-logo align-center">
        <div className="logo-bg">
          <img src={Logo} alt="Logo" className="logo" />
        </div>
        <h1 className="name">table</h1>
      </div>

      <div className="nav-links align-center">
        <div className="link-list align-center">
          <div className="dropdown-wrapper">
            <button
              type="button"
              className="align-center dropdown-trigger"
              onClick={() => setShowDropDown((prev) => !prev)}
            >
              Giải pháp
              {showDropDown ? <LuChevronUp /> : <LuChevronDown />}
            </button>

            {showDropDown && (
              <NavDropDown onClose={() => setShowDropDown(false)} />
            )}
          </div>

          <NavLink to="/" onClick={() => setShowDropDown(false)}>
            Thiết bị
          </NavLink>
          <NavLink to="/" onClick={() => setShowDropDown(false)}>
            Bảng giá
          </NavLink>
          <NavLink to="/" onClick={() => setShowDropDown(false)}>
            Hỗ trợ
          </NavLink>
        </div>

        <div className="nav-auth">
          <button className="login-btn align-center" type="button">
            <span className="btn-text">Đăng nhập</span>
          </button>

          <button className="free-trial-btn align-center" type="button">
            <span className="btn-text">Sử dụng miễn phí</span>
            <LuArrowRight className="btn-icon" size={24} />
          </button>
        </div>
      </div>

      <button
        type="button"
        className={`hamburger-btn align-center ${showMobileMenu ? "active" : ""}`}
        aria-label={showMobileMenu ? "Đóng menu" : "Mở menu"}
        onClick={() => setShowMobileMenu((prev) => !prev)}
      >
        {showMobileMenu ? <LuX size={24} /> : <LuMenu size={24} />}
      </button>

      {showMobileMenu && (
        <MobileMenu
          showDropDown={showDropDown}
          setShowDropDown={setShowDropDown}
          onClose={closeMobileMenu}
        />
      )}
    </nav>
  );
};

export default Navbar;
