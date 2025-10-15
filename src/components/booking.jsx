import React, { useState } from "react";
import "../styles/booking.css";

// PNG icons
import UserIcon from "../assets/icons/user.png";
import MailIcon from "../assets/icons/mail.png";
import TelephoneIcon from "../assets/icons/telephone.png";
import PeoplesIcon from "../assets/icons/people.png";
import LocationIcon from "../assets/icons/location.png";

function Booking() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    startTime: "",
    expectedGuests: "",
    location: "",
    services: {
      dj: false,
      lighting: false,
      audio: false,
      mc: false,
      photoBooth: false,
      specialEffects: false,
    },
    additionalDetails: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        services: { ...prev.services, [name]: checked },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking Data:", formData);
    alert("Booking request submitted!");
  };

  return (
    <section id="booking" className="booking-section">
      {/* Header Above Card */}
      <div className="booking-header">
        <h1 className="booking-title">Book Your Event</h1>
        <h3 className="booking-subtext">
          Ready to create an unforgettable experience? Fill out the form below
          and we'll get back to you with a custom quote.
        </h3>
      </div>

      {/* Booking Card */}
      <div className="booking-card">
        <h4 className="event-title-card">Event Details</h4>
        <p className="event-subtitle">
          Tell us about your event and we'll create the perfect audio-visual
          experience
        </p>

        <form className="booking-form" onSubmit={handleSubmit}>
          {/* Full Name & Email */}
          <div className="form-row">
            <div className="input-group">
              <label htmlFor="fullName" className="input-label">
                Full Name
              </label>
              <div className="icon-input">
                <img src={UserIcon} alt="user" />
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="email" className="input-label">
                Email
              </label>
              <div className="icon-input">
                <img src={MailIcon} alt="email" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Phone & Event Type */}
          <div className="form-row">
            <div className="input-group">
              <label htmlFor="phone" className="input-label">
                Phone
              </label>
              <div className="icon-input">
                <img src={TelephoneIcon} alt="phone" />
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="eventType" className="input-label">
                Event Type
              </label>
              <div className="icon-input">
                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Event Type</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Party">Party</option>
                  <option value="Corporate">Corporate</option>
                  <option value="Festival">Festival</option>
                </select>
              </div>
            </div>
          </div>

          {/* Event Date, Start Time, Expected Guests */}
          <div className="form-row">
            <div className="input-group">
              <label htmlFor="eventDate" className="input-label">
                Event Date
              </label>
              <div className="icon-input">
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="startTime" className="input-label">
                Start Time
              </label>
              <div className="icon-input">
                <input
                  type="time"
                  id="startTime"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="expectedGuests" className="input-label">
                Expected Guests
              </label>
              <div className="icon-input">
                <img src={PeoplesIcon} alt="guests" />
                <input
                  type="number"
                  id="expectedGuests"
                  name="expectedGuests"
                  placeholder="Guests count"
                  value={formData.expectedGuests}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="form-row">
            <div className="input-group">
              <label htmlFor="location" className="input-label">
                Location
              </label>
              <div className="icon-input">
                <img src={LocationIcon} alt="location" />
                <input
                  type="text"
                  id="location"
                  name="location"
                  placeholder="Venue / Location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Services Needed */}
          <div className="booking-services-section">
            <p className="booking-services-title">Services Needed:</p>
            <div className="booking-services-row">
  {Object.keys(formData.services).map((service) => (
    <label key={service}>
      <input
        type="checkbox"
        name={service}
        checked={formData.services[service]}
        onChange={handleChange}
      />
      <span>{service.charAt(0).toUpperCase() + service.slice(1)}</span>
    </label>
  ))}
</div>

          </div>

          {/* Additional Details */}
          <div className="input-group">
            <label htmlFor="additionalDetails" className="input-label">
              Additional Details
            </label>
            <div className="icon-input">
              <textarea
                id="additionalDetails"
                name="additionalDetails"
                placeholder="Add any extra details..."
                value={formData.additionalDetails}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" className="booking-button">
            Submit Booking Request
          </button>
        </form>
      </div>
    </section>
  );
}

export default Booking;
