// src/pages/Services.jsx
import React from 'react';
import Hero from '../components/Hero';
import { servicesData } from '../data/siteData';
import './Services.css';

const Services = () => {
  return (
    <div className="services-page">
      <Hero 
        videoSrc="https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-with-a-swimming-pool-41552-large.mp4"
        title="OUR EXPERTISE"
        subtitle="Comprehensive Architectural Design & Fit-Out Services"
      />
      <section className="section-padding container">
        <div className="services-list">
          {servicesData.map((item) => (
            <div key={item.id} className="service-row">
              <img src={item.image} alt={item.title} />
              <div className="service-row-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;