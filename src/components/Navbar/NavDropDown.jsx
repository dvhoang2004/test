import React from "react";
import { NavLink } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";

import "./NavDropDown.css";

const NavDropDown = ({ onClose }) => {
  const solutionItems = [
    { label: "Lorem ipsum dolor", arrow: false },
    { label: "Sed do eiusmod tempor", arrow: true },
    { label: "Lorem ipsum dolor", arrow: false },
    { label: "Sed do eiusmod tempor", arrow: false },
  ];

  return (
    <div className="dropdown-menu">
      {solutionItems.map((item, index) => (
        <NavLink key={index} to="/" className="dropdown-item" onClick={onClose}>
          <span>{item.label}</span>
          {item.arrow && <LuArrowRight className="dropdown-item-icon" />}
        </NavLink>
      ))}
    </div>
  );
};

export default NavDropDown;
