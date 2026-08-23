// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero';
import { servicesData, portfolioData, testimonialsData } from '../data/siteData';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <Hero 
        videoSrc="https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-with-a-swimming-pool-41552-large.mp4"
        title="LUXURY INTERIOR DESIGN, LANDSCAPING & RENOVATION EXPERTS IN DUBAI"
        subtitle="Creating Bespoke Interior & Exterior Living Spaces"
        ctaText="Book Free Consultation"
        ctaLink="/contact"
      />

      {/* Intro Section */}
      <section className="section-padding intro-section">
        <div className="container grid-2">
          <div>
            <span className="sub-title">CONCEPT TO REALITY</span>
            <h2>Feel Free To Discuss Spaces</h2>
          </div>
          <div>
            <p>At Milestone Dubai, we offer high-end residential interior designs, full villa renovations, and architectural outdoor landscapes tailored to meet refined tastes across the UAE.</p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="section-header">
            <span className="sub-title">WHAT WE OFFER</span>
            <h2>Our Services</h2>
          </div>
          <div className="card-grid">
            {servicesData.map((service) => (
              <div key={service.id} className="service-card">
                <img src={service.image} alt={service.title} />
                <div className="card-body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link to="/services" className="card-link">EXPLORE MORE &rarr;</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-item"><h3>22+</h3><p>Years in Dubai</p></div>
          <div className="stat-item"><h3>1,000+</h3><p>Flawless Projects</p></div>
          <div className="stat-item"><h3>100+</h3><p>Exquisite Hotels</p></div>
          <div className="stat-item"><h3>80+</h3><p>In-House Team</p></div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <span className="sub-title">PORTFOLIO</span>
            <h2>Featured Across Dubai</h2>
          </div>
          <div className="card-grid">
            {portfolioData.map((project) => (
              <div key={project.id} className="project-card">
                <img src={project.image} alt={project.title} />
                <div className="project-info">
                  <span>{project.category}</span>
                  <h4>{project.title}</h4>
                  <p>{project.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-light">
        <div className="container text-center">
          <span className="sub-title">TESTIMONIALS</span>
          <h2>What Our Clients Say About Us</h2>
          <div className="testimonial-box">
            <p>"{testimonialsData[0].quote}"</p>
            <h5>{testimonialsData[0].author}</h5>
            <small>{testimonialsData[0].location}</small>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;