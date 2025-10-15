import React from "react";
import "../styles/getintouch.css";

// Icons (use PNG/SVG from assets)
import PhoneIcon from "../assets/icons/telephone.png";
import MailIcon from "../assets/icons/mail.png";
import LocationIcon from "../assets/icons/location.png";
import ClockIcon from "../assets/icons/time.png";
import Logo from "../assets/images/dj-logo.jpeg";
import InstagramIcon from "../assets/icons/instagram.png";
import FacebookIcon from "../assets/icons/facebook.png";
import TwitterIcon from "../assets/icons/twitter.png";

function GetInTouch() {
  return (
    <section id="getintouch" className="getintouch-section">
      {/* Header */}
      <div className="getintouch-header">
        <h2 className="title">Get In Touch</h2>
        <p className="subtitle">
          Ready to make your event unforgettable? Contact us today for a free
          consultation and custom quote.
        </p>
      </div>

      {/* Main Layout */}
      <div className="getintouch-layout">
        {/* LEFT SIDE */}
        <div className="left-side">
          {/* Info Cards Grid */}
          <div className="info-cards-grid">
            <div className="info-card">
              <div className="info-card-icon">
                <img src={PhoneIcon} alt="phone" />
              </div>
              <div className="info-card-content">
                <h4>Phone</h4>
                <p>+91 86085 97738</p>
                <p>+91 80560 06849</p>
                <a href="tel:+918608597738">Call us</a>
              </div>
            </div>

            <div className="info-card">
              <div className="info-card-icon">
                <img src={MailIcon} alt="email" />
              </div>
              <div className="info-card-content">
                <h4>Email</h4>
                <p>info@soundbaar.com</p>
                <p>bookings@soundbaar.com</p>
                <a href="mailto:info@soundbaar.com">Send email</a>
              </div>
            </div>

            <div className="info-card">
              <div className="info-card-icon">
                <img src={LocationIcon} alt="location" />
              </div>
              <div className="info-card-content">
                <h4>Location</h4>
                <p>No:24, Sri lakshmi nagar</p>
                <p>Alapakkam, chennai-116</p>
                <a href="#">Get directions</a>
              </div>
            </div>

            <div className="info-card">
              <div className="info-card-icon">
                <img src={ClockIcon} alt="hours" />
              </div>
              <div className="info-card-content">
                <h4>Business Hours</h4>
                <p>Mon-Fri: 9AM–8PM</p>
                <p>Sat-Sun: 10AM–6PM</p>
                <a href="#">Schedule call</a>
              </div>
            </div>
          </div>

          {/* Social Media Card */}
          <div className="social-card">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#">
                <img src={InstagramIcon} alt="instagram" /> Instagram
              </a>
              <a href="#">
                <img src={FacebookIcon} alt="facebook" /> Facebook
              </a>
              <a href="#">
                <img src={TwitterIcon} alt="twitter" /> Twitter
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right-side">
          {/* Brand Card */}
          <div className="brand-card">
            <img src={Logo} alt="logo" className="brand-logo" />
            <h3>Sound Baar</h3>
            <p>
              Premier audio and lighting services for unforgettable events. With
              over 10 years of experience, we bring professional-grade equipment
              and expertise to make your celebration perfect.
            </p>
            <div className="brand-buttons">
              <button className="btn-primary">Get Free Quote</button>
              <button className="btn-secondary">View Portfolio</button>
            </div>
          </div>

          {/* Map Card */}
          <div className="map-card">
            <img src={LocationIcon} alt="map" />
            <h4>Interactive Map</h4>
            <p>Sri Lakshmi Nagar, Alapakkam, chennai-116</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2024 Sound Baar. All rights reserved. | Professional DJ & Audio-Visual Services
        </p>
      </footer>
    </section>
  );
}

export default GetInTouch;
