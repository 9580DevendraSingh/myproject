import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <div className="about-container">
        <h1 className="about-title">About Us</h1>
        
        <div className="about-content">
          <p className="about-intro">
            Welcome to <span className="company-name">SkillBridge</span>, 
            your trusted partner in IT consulting and human capital solutions. With over 25 years 
            of experience in the technology industry, we have been at the forefront of digital 
            transformation, helping businesses navigate the complex landscape of modern technology.
          </p>
          
          <p className="about-description">
            Our mission is to bridge the gap between innovative technology solutions and 
            exceptional talent. We specialize in providing comprehensive IT consulting services, 
            from strategic planning to implementation, ensuring our clients stay ahead in the 
            competitive digital marketplace.
          </p>
          
          <div className="about-cards">
            <div className="about-card">
              <h3 className="card-title">Our Vision</h3>
              <p className="card-text">
                To be the leading IT consulting firm that empowers businesses through 
                innovative technology solutions and exceptional human capital.
              </p>
            </div>
            
            <div className="about-card">
              <h3 className="card-title">Our Values</h3>
              <ul className="values-list">
                <li>• Excellence in service delivery</li>
                <li>• Innovation and continuous learning</li>
                <li>• Integrity in all our interactions</li>
                <li>• Commitment to client success</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;