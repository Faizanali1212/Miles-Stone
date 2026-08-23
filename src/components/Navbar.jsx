// src/components/Navbar.jsx
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          MILESTONE
          <span>DESIGN & BUILD</span>
        </Link>

        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>HOME</NavLink>
          <NavLink to="/about" onClick={closeMenu}>ABOUT US</NavLink>
          <NavLink to="/services" onClick={closeMenu}>SERVICES</NavLink>
          <NavLink to="/projects" onClick={closeMenu}>PROJECTS</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>CONTACT US</NavLink>
          <Link to="/contact" className="btn-gold mobile-cta" onClick={closeMenu}>
            BOOK NOW
          </Link>
        </div>

        <div className="nav-right">
          <button 
            className={`mobile-toggle ${isOpen ? 'open' : ''}`} 
            onClick={toggleMenu} 
            aria-label="Toggle Navigation"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;