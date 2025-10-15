import React from "react";
import "../styles/Djs.css";
import Dj1 from "../assets/images/Dj.jpg";
import Dj3 from "../assets/images/Dj3.jpg";
import Dj4 from "../assets/images/Dj4.jpg";

import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const djs = [
  {
    id: 1,
    name: "DJ Vinoth",
    role: "Hip-Hop DJ",
    image: Dj1,
    rating: 4.8,
    events: "500+",
    description: "Specializes in mixing high-energy hip-hop beats.",
    badges: ["Hip-Hop", "R&B", "Afrobeats", "Pop"],
  },
  {
    id: 2,
    name: "DJ Pity",
    role: "Electronic DJ",
    image: Dj3,
    rating: 4.5,
    events: "300+",
    description: "Known for electronic music and festival vibes.",
    badges: ["Electronic", "House", "Dance", "Pop"],
  },
  {
    id: 3,
    name: "DJ Guna",
    role: "R&B & Soul DJ",
    image: Dj4,
    rating: 4.7,
    events: "150+",
    description: "Expert in R&B grooves and soulful sets.",
    badges: ["R&B", "Soul", "Afrobeats", "Hip-Hop"],
  },
];

function DJs() {
  return (
    <section id="djs" className="djs-section">
      <h2 className="section-title">Meet our DJ's</h2>
      <h3 className="section-subtitle">Our talented roster of professional DJs brings years of experience and passion for music to every event.</h3>
      <div className="djs-cards">
        {djs.map((dj) => (
          <div key={dj.id} className="dj-card">
            <div className="dj-image">
              <img src={dj.image} alt={dj.name} />
              <div className="dj-info">
                <h3>{dj.name}</h3>
                <p>{dj.role}</p>
              </div>
            </div>
            <div className="dj-stats">
              <div className="rating">
                <FaStar className="star-icon" /> {dj.rating}
              </div>
              <div className="events">{dj.events} Events</div>
            </div>
            <p className="dj-description">{dj.description}</p>
            <div className="dj-badges">
              {dj.badges.map((badge, idx) => (
                <span key={idx} className="badge">{badge}</span>
              ))}
            </div>
            <button className="dj-button">Book {dj.name}</button>
          </div>
        ))}
      </div>
      <div className="view-all">
        <Link to="/djlists" className="view-all-button">View All DJ's</Link>
      </div>
    </section>
  );
}

export default DJs;
