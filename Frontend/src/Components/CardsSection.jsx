import React from "react";
import Slider from "react-slick";
import './CardsSection.css';

function CardsSection() {
    return (
    <div>
      {/* Statistics Cards Section */}
      <section className="stats-section">
        <div className="stats-container">
          {/* Card 1: Years Experience */}
          <div className="stat-card">
            <div className="stat-image">📅</div>
            <div className="stat-content">
              <h3 className="stat-title">Years Experience</h3>
              <div className="stat-number">25</div>
              <p className="stat-description">+ Years</p>
            </div>
          </div>
          
          {/* Card 2: Team Members */}
          <div className="stat-card">
            <div className="stat-image">👥</div>
            <div className="stat-content">
              <h3 className="stat-title">Team Members</h3>
              <div className="stat-number">400</div>
              <p className="stat-description">+ Members</p>
            </div>
          </div>
          
          {/* Card 3: Satisfied Clients */}
          <div className="stat-card">
            <div className="stat-image">😊</div>
            <div className="stat-content">
              <h3 className="stat-title">Satisfied Clients</h3>
              <div className="stat-number">14</div>
              <p className="stat-description">+ Clients</p>
            </div>
          </div>
          
          {/* Card 4: Projects Done */}
          <div className="stat-card">
            <div className="stat-image">🚀</div>
            <div className="stat-content">
              <h3 className="stat-title">Projects Done</h3>
              <div className="stat-number">22</div>
              <p className="stat-description">+ Projects</p>
            </div>
          </div>
        </div>
      </section>
    </div>
    );

}

export default CardsSection;