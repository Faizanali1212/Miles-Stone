// src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import heroVideo from '../images/WhatsApp Video 2026-08-23 at 4.55.40 PM.mp4';
import './Hero.css';

const Hero = ({ title, subtitle, ctaText, ctaLink }) => {
  return (
    <div className="hero-container">
      <video className="hero-video" autoPlay loop muted playsInline>
        <source src={heroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {ctaText && ctaLink && (
          <Link to={ctaLink} className="btn-gold">
            {ctaText}
          </Link>
        )}
      </div>
    </div>
  );
};

export default Hero;