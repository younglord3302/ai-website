import React, { useState } from 'react';
import { bookings } from '../mockData';
import './Booking.css';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    eventDate: '',
    eventTime: '',
    location: '',
    details: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    const newBooking = {
      id: Date.now(),
      ...formData,
      submittedAt: new Date().toISOString()
    };

    // Add to mock bookings array
    bookings.push(newBooking);

    console.log('Booking submitted:', newBooking);
    setSubmitted(true);

    // Reset form after 5 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        eventDate: '',
        eventTime: '',
        location: '',
        details: ''
      });
      setSubmitted(false);
    }, 5000);
  };

  // Get tomorrow's date as minimum date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="booking">
      <div className="container">
        <h1>Book Your Session</h1>

        <div className="booking-content">
          {submitted ? (
            <div className="success-message">
              <h2>Booking Request Submitted!</h2>
              <p>Thank you for your booking request. I'll review your details and get back to you within 24 hours to confirm availability and discuss the next steps.</p>
              <div className="booking-details">
                <h3>Your Booking Details:</h3>
                <p><strong>Name:</strong> {formData.name}</p>
                <p><strong>Service:</strong> {formData.service}</p>
                <p><strong>Date:</strong> {formData.eventDate}</p>
                <p><strong>Time:</strong> {formData.eventTime}</p>
              </div>
            </div>
          ) : (
            <div className="booking-form-container">
              <div className="booking-info">
                <h2>Ready to Capture Your Moments?</h2>
                <p>Fill out the form below to request a booking. I'll get back to you as soon as possible to confirm availability and discuss details.</p>

                <div className="booking-features">
                  <h3>What to Expect:</h3>
                  <ul>
                    <li>Personalized consultation to understand your vision</li>
                    <li>Customized package recommendations</li>
                    <li>Flexible scheduling around your timeline</li>
                    <li>Professional photography services</li>
                  </ul>
                </div>

                <div className="contact-info">
                  <h3>Need to Talk First?</h3>
                  <p>Feel free to call me at <strong>(555) 123-4567</strong> or email <strong>alex@photography.com</strong> for immediate questions.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="booking-form">
                <h2>Booking Request</h2>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="service">Service Type *</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a service</option>
                      <option value="portrait">Portrait Session</option>
                      <option value="wedding">Wedding Photography</option>
                      <option value="landscape">Landscape Shoot</option>
                      <option value="event">Event Coverage</option>
                      <option value="family">Family Session</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="eventDate">Preferred Date *</label>
                    <input
                      type="date"
                      id="eventDate"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      min={minDate}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="eventTime">Preferred Time</label>
                    <select
                      id="eventTime"
                      name="eventTime"
                      value={formData.eventTime}
                      onChange={handleChange}
                    >
                      <option value="">Select time</option>
                      <option value="morning">Morning (9 AM - 12 PM)</option>
                      <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                      <option value="evening">Evening (5 PM - 8 PM)</option>
                      <option value="sunset">Sunset/Golden Hour</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="location">Location</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Studio, outdoor location, or your venue"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="details">Additional Details</label>
                  <textarea
                    id="details"
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Tell me about your vision, number of people, special requirements, etc."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">
                  Submit Booking Request
                </button>

                <p className="form-note">
                  * Required fields. I'll contact you within 24 hours to confirm your booking.
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;
