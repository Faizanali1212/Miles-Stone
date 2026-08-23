// src/pages/Projects.jsx
import React from 'react';
import Hero from '../components/Hero';
import { portfolioData } from '../data/siteData';
import './Projects.css';

const Projects = () => {
  return (
    <div className="projects-page">
      <Hero 
        videoSrc="https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-with-a-swimming-pool-41552-large.mp4"
        title="SIGNATURE PROJECTS"
        subtitle="Explore Our Completed Villa Renovations & Landscapes Across Dubai"
      />
      <section className="section-padding container">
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
      </section>
    </div>
  );
};

export default Projects;