import React, { useState } from "react";
import "../styles/djlists.css";
import Dj1 from "../assets/images/Dj.jpg";
import Dj2 from "../assets/images/Dj2.jpg";
import Dj3 from "../assets/images/Dj3.jpg";
import Dj4 from "../assets/images/Dj4.jpg";
import Dj5 from "../assets/images/Dj5.jpg";
import Dj6 from "../assets/images/Dj6.jpg";

import { FaStar, FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const djs = [
  {
    id: 1,
    name: "DJ Vinoth",
    role: "CEO & Founder",
    image: Dj1,
    rating: 4.9,
    events: "500+",
    description: "Specializes in mixing high-energy hip-hop beats.",
    genres: ["Hip-Hop", "R&B", "Afrobeats", "Pop"],
    social: { fb: "#", insta: "#", twitter: "#" },
  },
  {
    id: 2,
    name: "DJ Pity",
    role: "Electronic DJ",
    image: Dj3,
    rating: 4.6,
    events: "300+",
    description: "Known for electronic music and festival vibes.",
    genres: ["Electronic", "House", "Dance", "Pop"],
    social: { fb: "#", insta: "#", twitter: "#" },
  },
  {
    id: 3,
    name: "DJ Guna",
    role: "R&B & Soul DJ",
    image: Dj4,
    rating: 4.7,
    events: "150+",
    description: "Expert in R&B grooves and soulful sets.",
    genres: ["R&B", "Soul", "Afrobeats", "Hip-Hop"],
    social: { fb: "#", insta: "#", twitter: "#" },
  },
  {
    id: 4,
    name: "DJ Veanus",
    role: "Electronics & Soul DJ",
    image: Dj2,
    rating: 4.9,
    events: "250+",
    description: "Expert in R&B grooves and soulful sets.",
    genres: ["R&B", "Soul", "Afrobeats", "Hip-Hop"],
    social: { fb: "#", insta: "#", twitter: "#" },
  },
  {
    id: 5,
    name: "DJ Vasanth",
    role: "R&B & Hip-Hop",
    image: Dj5,
    rating: 4.3,
    events: "200+",
    description: "Expert in R&B grooves and soulful sets.",
    genres: ["R&B", "Soul", "Afrobeats", "Hip-Hop"],
    social: { fb: "#", insta: "#", twitter: "#" },
  },
  {
    id: 6,
    name: "DJ Vijay",
    role: "Pop & Soul DJ",
    image: Dj6,
    rating: 4.4,
    events: "180+",
    description: "Expert in R&B grooves and soulful sets.",
    genres: ["R&B", "Soul", "Afrobeats", "Hip-Hop"],
    social: { fb: "#", insta: "#", twitter: "#" },
  },
];

function DjLists() {
  const [genreFilter, setGenreFilter] = useState("");

  const filteredDJs = genreFilter
    ? djs.filter((dj) =>
        dj.genres.map((g) => g.toLowerCase()).includes(genreFilter.toLowerCase())
      )
    : djs;

  return (
    <section className="dj-lists-section">
      <h2 className="dj-section-title">Meet Our DJs</h2>
      <p className="dj-section-subtitle">
        Our talented roster of professional DJs brings years of experience and passion for music to every event.
      </p>

      {/* Filter */}
      <div className="dj-filter-wrapper">
        <label htmlFor="genreFilter">Filter by genre:</label>
        <select
          id="genreFilter"
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="Pop">Pop</option>
          <option value="Hip-Hop">Hip-Hop</option>
          <option value="R&B">R&B</option>
          <option value="Soul">Soul</option>
          <option value="Electronic">Electronic</option>
          <option value="House">House</option>
          <option value="Afrobeats">Afrobeats</option>
        </select>
      </div>

      {/* DJ Cards */}
      <div className="dj-cards-wrapper">
        {filteredDJs.map((dj) => (
          <div key={dj.id} className="dj-card">
            <div className="dj-card-image">
              <img src={dj.image} alt={dj.name} />
            </div>
            <div className="dj-card-content">
              <h3 className="dj-name">{dj.name}</h3>
              <p className="dj-role">{dj.role}</p>
              <div className="dj-stats">
                <span className="dj-rating">
                  <FaStar /> {dj.rating}
                </span>
                <span className="dj-events">{dj.events} Events</span>
              </div>
              <p className="dj-description">{dj.description}</p>
              <div className="dj-genres">
                {dj.genres.map((genre, idx) => (
                  <span key={idx} className="dj-genre-badge">{genre}</span>
                ))}
              </div>
              <div className="dj-social-links">
                <a href={dj.social.fb}><FaFacebookF /></a>
                <a href={dj.social.insta}><FaInstagram /></a>
                <a href={dj.social.twitter}><FaTwitter /></a>
              </div>
              <button className="dj-book-btn">Book {dj.name}</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DjLists;
