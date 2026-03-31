import React from "react";
import "./Navbar.css";

function Navbar() {
  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Projects", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="Nav">
      <a href="/" className="home">
        <b>ICONEX</b>
        <i className="fa-solid fa-code"></i>
      </a>
      <div className="nav-items">
        {navLinks.map((link) => (
          <a href={link.href} key={link.name}>
            {link.name}
          </a>
        ))}
      </div>
      <div className="nav-icons">
        <a
          href="https://www.facebook.com/profile.php?id=61555711623770"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fa-brands fa-facebook-f"></i>
        </a>
        <a
          href="https://x.com/MuhammadF920736"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fa-brands fa-x-twitter"></i>
        </a>
        <a
          href="https://github.com/bjcreators336"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fa-brands fa-github"></i>
        </a>
        <a
          href="https://www.instagram.com/bj.creators/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fa-brands fa-instagram"></i>
        </a>
        <a
          href="https://www.linkedin.com/in/muhammadf336"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fa-brands fa-square-linkedin"></i>
        </a>
      </div>
    </div>
  );
}

export default Navbar;
