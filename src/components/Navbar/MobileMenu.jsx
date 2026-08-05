import React from "react";
import { NavLink } from "react-router-dom";
import { LuChevronDown, LuChevronUp, LuArrowRight } from "react-icons/lu";

import "./MobileMenu.css";
import NavDropDown from "./NavDropDown";

const MobileMenu = ({ showDropDown, setShowDropDown, onClose }) => {
  return (
    <div className="mobile-menu">
      <div className="mobile-link-list">
        <div className="mobile-dropdown-wrapper">
          <button
            type="button"
            className="mobile-dropdown-trigger"
            onClick={() => setShowDropDown((prev) => !prev)}
          >
            <span>Giải pháp</span>
            {showDropDown ? (
              <LuChevronUp size={18} />
            ) : (
              <LuChevronDown size={18} />
            )}
          </button>

          {showDropDown && (
            <div className="mobile-dropdown-panel">
              <NavDropDown onClose={onClose} />
            </div>
          )}
        </div>

        <NavLink to="/" onClick={onClose}>
          Thiết bị
        </NavLink>
        <NavLink to="/" onClick={onClose}>
          Bảng giá
        </NavLink>
        <NavLink to="/" onClick={onClose}>
          Hỗ trợ
        </NavLink>
      </div>

      <div className="mobile-nav-auth">
        <button className="login-btn align-center" type="button">
          <span className="btn-text">Đăng nhập</span>
        </button>

        <button className="free-trial-btn align-center" type="button">
          <span className="btn-text">Sử dụng miễn phí</span>
          <LuArrowRight className="btn-icon" size={24} />
        </button>
      </div>
    </div>
  );
};

export default MobileMenu;
