// src/pages/About.jsx
import React from 'react';
import Hero from '../components/Hero';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <Hero 
        videoSrc="https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-with-a-swimming-pool-41552-large.mp4"
        title="ABOUT MILESTONE"
        subtitle="Tailor-made High-End Architecture, Interiors & Outdoors"
      />
      <section className="section-padding container">
        <div className="grid-2">
          <div>
            <span className="sub-title">OUR STORY</span>
            <h2>20+ Years Of Creating Milestones</h2>
            <p>Milestone Dubai is an award-winning design and build company delivering full-scope villa renovations, interior architecture, and landscape transformations.</p>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80" 
            alt="Milestone Team & Space" 
            className="about-img"
          />
        </div>
      </section>
    </div>
  );
};

export default About;