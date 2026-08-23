// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h3 className="footer-heading">MILESTONE</h3>
          <p>We Design & Build Custom Luxury Spaces across Dubai.</p>
        </div>
        <div className="footer-col">
          <h4>QUICK LINKS</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>CONTACT</h4>
          <p>Al Quoz Industrial 1, Dubai, UAE</p>
          <p>Phone: +971 4 340 9404</p>
          <p>Email: enquiry@milestonedubai.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Milestone Dubai LLC. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;