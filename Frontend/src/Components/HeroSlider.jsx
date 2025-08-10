import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './HeroSlider.css';

function HeroSlider({ user }) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    fade: true,
    arrows: false,
  };
  return (
    <>
     <div className="home-container">
      {/* Slider Section */}
      <div className="slider-container">
        <Slider {...settings}>
          <div className="slide-item">
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" alt="IT Services" />
            <div className="slide-overlay">
              <h2>Innovative IT Solutions</h2>
              <p>Transforming businesses through cutting-edge technology</p>
            </div>
          </div>

          <div className="slide-item">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" alt="IT Hiring" />
            <div className="slide-overlay">
              <h2>Top Tech Talent</h2>
              <p>Connecting companies with exceptional IT professionals</p>
            </div>
          </div>
          
          <div className="slide-item">
            <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" alt="Career Opportunities" />
            <div className="slide-overlay">
              <h2>Your Dream Career</h2>
              <p>Find your perfect role in the tech industry</p>
            </div>
          </div>
        </Slider>
      </div>
    </div>

    </>
  );
}
export default HeroSlider;