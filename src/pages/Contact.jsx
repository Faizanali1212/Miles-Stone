// src/pages/Contact.jsx
import React, { useState } from 'react';
import Hero from '../components/Hero';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', location: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting Milestone Dubai. Our design experts will reach out within 24 hours.');
  };

  return (
    <div className="contact-page">
      <Hero 
        videoSrc="https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-with-a-swimming-pool-41552-large.mp4"
        title="START YOUR PROJECT"
        subtitle="Get In Touch With Our Interior & Landscaping Experts"
      />
      <section className="section-padding container grid-2">
        <div className="contact-info">
          <span className="sub-title">CONTACT US</span>
          <h2>Our Experts Will Get Back To You</h2>
          <p><strong>Office Address:</strong> Warehouse E2, Street #13A, Al Quoz Industrial 1, Dubai, UAE</p>
          <p><strong>Phone:</strong> +971 52 219 4947 / +971 4 340 9404</p>
          <p><strong>Email:</strong> enquiry@milestonedubai.com</p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Full Name *" 
            required 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          <input 
            type="tel" 
            placeholder="Phone Number *" 
            required 
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
          <input 
            type="text" 
            placeholder="Property Location *" 
            required 
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
          />
          <textarea 
            placeholder="Tell us about your project requirements..." 
            rows="5"
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
          ></textarea>
          <button type="submit" className="btn-gold">BOOK CONSULTATION</button>
        </form>
      </section>
    </div>
  );
};

export default Contact;