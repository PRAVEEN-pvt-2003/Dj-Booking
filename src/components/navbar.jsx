import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      {/* Hamburger Menu */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Logo */}
      <div className="navbar-logo">
        <Link to="/" className="logo-link">Sound Baar</Link>
      </div>

      {/* Navbar Links */}
      <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link></li>
        <li><Link to="/djlists" onClick={() => setMenuOpen(false)}>DJs</Link></li>
        <li><Link to="/booking" onClick={() => setMenuOpen(false)}>Booking</Link></li>
        <li><Link to="/getintouch" onClick={() => setMenuOpen(false)}>Get in Touch</Link></li>
      </ul>

      {/* Quote Button */}
      <div className="navbar-btn">
        <Link to="/getquotes" className="quote-btn">Get Quote</Link>
      </div>
    </nav>
  );
}

export default Navbar;
