import React from "react";
import DjLogo from "./assets/images/dj-logo.jpeg";
import BookingLogo from "./assets/icons/appointment.png";
import "./styles/home.css";

function Home() {
  return (
    <section id="home" className="home-section">
      {/* Logo / Icon */}
      <div className="home-logo">
        <img src={DjLogo} alt="DJ Logo" />
      </div>

      {/* Heading */}
      <h1 className="home-title">Premium DJ Services</h1>
      <p className="home-subtext">
        Professional audio and lighting solutions for unforgettable events.
        From corporate gatherings to wedding celebrations.
      </p>

      {/* Buttons */}
      <div className="home-buttons">
        <a href="#booking" className="btn-primary"><img src={BookingLogo}/>Book Now</a>
        <a href="#demo" className="btn-secondary">▶ Watch Demo</a>
      </div>

      {/* Stats */}
      <div className="home-stats">
        <div>
          <h3>500+</h3>
          <p>Events Completed</p>
        </div>
        <div>
          <h3>50+</h3>
          <p>Professional DJs</p>
        </div>
        <div>
          <h3>100%</h3>
          <p>Client Satisfaction</p>
        </div>
      </div>

    </section>
  );
}

export default Home;
