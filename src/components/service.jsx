import React from "react";
import "../styles/service.css";
import DjView from "../assets/images/dj-playing.jpg";
import DjLights from "../assets/images/Dj-lights.jpg";
import DjEquipment from "../assets/images/Dj-equipment.jpg";
import DjEvent from "../assets/images/Dj-event.jpg";

function Services() {
  return (
    <section id="services" className="services-section">
      {/* Section Title */}
      <h2 className="services-title">Our Services</h2>
      <p className="services-subtext">
        Complete audio and lighting solutions for every occasion. 
        We bring professional-grade equipment and expertise to make your event unforgettable.
      </p>

      {/* Service Cards */}
      <div className="services-container">
        
        {/* DJ Services */}
        <div className="service-card">
          <img src={DjView} alt="DJ Services" className="service-img" loading="lazy"/>
          <div className="service-content">
            <h3>DJ Services</h3>
            <p>
              Professional DJs for all types of events with extensive music libraries and seamless mixing.
            </p>
            <ul>
              <li>Professional DJ Equipment</li>
              <li>Vast Music Library</li>
              <li>Custom Playlists</li>
              <li>Live Mixing</li>
            </ul>
          </div>
        </div>

        {/* Lighting Solutions */}
        <div className="service-card">
          <img src={DjLights} alt="Lighting Solutions" className="service-img" loading="lazy"/>
          <div className="service-content">
            <h3>Lighting Solutions</h3>
            <p>
              Dynamic lighting setups that transform your venue and create the perfect atmosphere.
            </p>
            <ul>
              <li>LED Uplighting</li>
              <li>Moving Head Lights</li>
              <li>Laser Shows</li>
              <li>Custom Color Schemes</li>
            </ul>
          </div>
        </div>

        {/* DJ Services */}
        <div className="service-card">
          <img src={DjEquipment} alt="DJ Services" className="service-img" loading="lazy" />
          <div className="service-content">
            <h3>Audio Equipments</h3>
            <p>
             Premium sound systems ensuring crystal clear audio for speeches, music, and presentations</p>
            <ul>
              <li>Premium Speakers</li>
              <li>Wireless Microphones</li>
              <li>Mixing Consoles</li>
              <li>Audio Processing</li>
            </ul>
          </div>
        </div>

        {/* DJ Services */}
        <div className="service-card">
          <img src={DjEvent} alt="DJ Services" className="service-img" loading="lazy"/>
          <div className="service-content">
            <h3>Event Planning</h3>
            <p>
            Complete event coordination ensuring seamless execution from setup to breakdown 
            </p>
            <ul>
              <li>Timeline Management</li>
              <li>Vendor Coordination</li>
              <li>Setup & Breakdown</li>
              <li>Technical Support</li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Services;
