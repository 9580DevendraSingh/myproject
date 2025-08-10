import React from 'react';
import './Services.css';

function Services() {
  const services = [
    {
      title: "IT Strategy Consulting",
      description: "Strategic technology planning to align IT infrastructure with business objectives.",
      icon: "🎯"
    },
    {
      title: "Software Development",
      description: "Custom software solutions tailored to your business needs and requirements.",
      icon: "💻"
    },
    {
      title: "Cloud Solutions",
      description: "Migration, implementation, and management of cloud-based infrastructure and services.",
      icon: "☁️"
    },
    {
      title: "IT Staff Augmentation",
      description: "Access to skilled IT professionals to supplement your existing team capabilities.",
      icon: "👥"
    },
    {
      title: "Cybersecurity Services",
      description: "Comprehensive security solutions to protect your digital assets and data.",
      icon: "🔒"
    },
    {
      title: "Digital Transformation",
      description: "End-to-end digital transformation services to modernize your business processes.",
      icon: "🚀"
    }
  ];

  return (
    <div className="services-page">
      <div className="services-container">
        <div className="services-header">
          <h1 className="services-title">Our Services</h1>
          <p className="services-subtitle">
            Comprehensive IT consulting services designed to drive your business forward 
            with cutting-edge technology solutions and expert guidance.
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
        
        <div className="services-cta">
          <div className="cta-card">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-description">
              Contact us today to discuss how our services can help transform your business.
            </p>
            <a href="#contact" className="cta-button">Get in Touch</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;