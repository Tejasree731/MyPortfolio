import React, { useState } from "react";
import "../styles/Nav.css";
import {Link} from "react-scroll"
function Nav() {
    const navItems = [
    { to: "home", label: "Home" },
    { to: "about", label: "About" },
    { to: "projects", label: "Projects" },
    { to: "experience", label: "Experience" },
    { to: "contact", label: "Contact" },
    ];

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

  return (
    <nav>
        <h1 className="logo">PORTFOLIO.</h1>
        <ul className="desktopmenu">
            {navItems.map((item) => (
            <li key={item.to}>
                <Link
                to={item.to}
                activeClass="active"
                spy={true}
                smooth={true}
                duration={500}
                offset={-80}
                >
                {item.label}
                </Link>
            </li>
            ))}
        </ul>
        <div
        className={`hamburger ${isOpen ? "activeham" : ""}`}
        onClick={toggleMenu}
      >
        <div className="ham"></div>
        <div className="ham"></div>
        <div className="ham"></div>
      </div>
        <ul className={`mobilemenu ${isOpen ? "activemobile" : ""}`}>
        {navItems.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              activeClass="active"
              spy={true}
              smooth={true}
              duration={500}
              offset={-80}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          </li>
        ))}
        </ul>
    </nav>
  )
}

export default Nav
