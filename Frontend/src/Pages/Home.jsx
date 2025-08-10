import React from 'react';
import HeroSlider from '../Components/HeroSlider.jsx';
import CardsSection from '../Components/CardsSection.jsx';
// import UserDetailsSection from '../Components/UserDetailsSection.jsx';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <main className="main-content">
        <div className="container">
          <HeroSlider />
          <CardsSection />
          {/* <UserDetailsSection /> */}
        </div>
      </main>
    </div>
  );
}

export default Home;