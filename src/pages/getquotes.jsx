import React, { useState } from "react";
import "../styles/getquotes.css";

function GetQuote() {
  const [formData, setFormData] = useState({
    eventType: "",
    guests: "",
    eventDate: "",
    startTime: "",
    endTime: "",
    venueName: "",
    venueType: "",
    venueAddress: "",
    services: {
      dj: false,
      lighting: false,
      audio: false,
      mc: false,
      photoBooth: false,
    },
    budget: "",
    fullName: "",
    email: "",
    phone: "",
    specialRequests: "",
    referral: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData({
        ...formData,
        services: { ...formData.services, [name]: checked },
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Quote Data:", formData);
    alert("Your custom quote request has been submitted!");
  };

  return (
    <section className="quote-section">
      {/* Header */}
      <div className="quote-header">
        <h2>Get Your DJ Quote</h2>
        <p>
          Ready to make your event unforgettable? Fill out our quick form and
          receive a personalized quote within 24 hours.
        </p>
      </div>

      <form className="get-quote-form" onSubmit={handleSubmit}>
        {/* Event Details */}
        <div className="get-quote-card">
          <h3>Event Details</h3>
          <p>Tell us about your upcoming event</p>
          <div className="form-row">
            <div>
              <label>Event Type*</label>
              <select
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                required
              >
                <option value="">Select Event Type</option>
                <option>Wedding</option>
                <option>Birthday Party</option>
                <option>Corporate Event</option>
                <option>Club/Bar Event</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label>Expected Guests</label>
              <input
                type="number"
                name="guests"
                placeholder="Expected Guests"
                value={formData.guests}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="form-row-3">
            <div>
              <label>Event Date*</label>
              <input
                type="date"
                name="eventDate"
                value={formData.eventDate}
                onChange={handleChange}
              />
            </div>
            <div>
              <label>Start Time</label>
              <input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
              />
            </div>
            <div>
              <label>End Time</label>
              <input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Venue Info */}
        <div className="get-quote-card">
          <h3>Venue Information</h3>
          <p>Where will your event take place?</p>
          <div className="form-row">
            <div>
              <label>Venue Name*</label>
              <input
                type="text"
                name="venueName"
                placeholder="Venue Name"
                value={formData.venueName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label>Venue Type*</label>
              <select
                name="venueType"
                value={formData.venueType}
                onChange={handleChange}
              >
                <option value="">Select Venue Type</option>
                <option>Indoor</option>
                <option>Outdoor</option>
                <option>Tent/Pavilion</option>
                <option>Restaurant/Bar</option>
                <option>Hotel/Venue</option>
                <option>Private Residence</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div>
            <label>Venue Address*</label>
            <input
              type="text"
              name="venueAddress"
              placeholder="Venue Address"
              value={formData.venueAddress}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Services Needed */}
<div className="get-quote-card">
  <h3>Services Needed</h3>
  <p>Select all services you're interested in</p>
  <div className="get-services-grid">
    {[
      { key: "dj", label: "DJ", detail: "Professional DJ to keep the music flowing." },
      { key: "lighting", label: "Lighting", detail: "Custom lighting setups for any vibe." },
      { key: "audio", label: "Audio", detail: "High-quality sound systems." },
      { key: "mc", label: "MC", detail: "Host to keep your guests engaged." },
      { key: "photoBooth", label: "Photo Booth", detail: "Fun photo booth for memories." },
      { key: "other", label: "Other", detail: "Additional services on request." },
    ].map((service) => (
      <div key={service.key} className="get-service-card">
        <label>
          <input
            type="checkbox"
            name={service.key}
            checked={formData.services[service.key]}
            onChange={handleChange}
          />
          <div className="get-service-info">
            <h4>{service.label}</h4>
            <p>{service.detail}</p>
          </div>
        </label>
      </div>
    ))}
  </div>
</div>


        {/* Budget + Contact */}
        <div className="form-row">
          <div className="get-quote-card">
            <h3>Budget Range</h3>
            <label>Select Your Budget</label>
            <select
              name="budget"
              value={formData.budget}
              onChange={handleChange}
            >
              <option value="">Select Budget</option>
              <option>₹5,000 - ₹10,000</option>
              <option>₹10,000 - ₹15,000</option>
              <option>₹15,000 - ₹20,000</option>
              <option>₹20,000 - ₹25,000</option>
              <option>₹25,000 - ₹30,000</option>
              <option>₹30,000 - ₹35,000</option>
            </select>
          </div>
          <div className="get-quote-card">
            <h3>Contact Information</h3>
            <label>Full Name*</label>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <label>Phone Number*</label>
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Additional Info */}
        <div className="get-quote-card">
          <h3>Additional Information</h3>
          <p>Anything else we should know about your event?</p>
          <div>
            <label>Special Requests or Requirements</label>
            <textarea
              name="specialRequests"
              placeholder="Special Requests or Requirements"
              value={formData.specialRequests}
              onChange={handleChange}
            />
          </div>
          <div>
  <label>How did you hear about us?</label>
  <select
    name="referral"
    value={formData.referral}
    onChange={handleChange}
  >
    <option value="">Select an option</option>
    <option value="google search">Google Search</option>
    <option value="social media">Social Media</option>
    <option value="referral from friend">Referral from Friend</option>
    <option value="venue recommendation">Venue Recommendation</option>
    <option value="previous client">Previous Client</option>
    <option value="other">Other</option>
  </select>
</div>

        </div>

        {/* Submit */}
        <button type="submit" className="get-quote-btn">
          Get My Custom Quote
        </button>
      </form>

      {/* Footer */}
      <div className="quote-footer">
        <p>
          Questions? Call us at <a href="tel:+91 86085 97738">+91 86085 97738 </a> or
          email <a href="mailto:hello@djbooking.com">hello@djbooking.com</a>
        </p>
      </div>
    </section>
  );
}

export default GetQuote;
