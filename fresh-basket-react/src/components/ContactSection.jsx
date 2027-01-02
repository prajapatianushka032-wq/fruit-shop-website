import React, { useState } from 'react';

export default function ContactSection({ onSendMessage }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      onSendMessage(null);
      return;
    }
    onSendMessage(form.name.trim());
    setForm({ name: '', email: '', phone: '', message: '' });
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Visit or Contact Fresh Basket</h2>
          <p className="section-desc">
            Have a bulk fruit basket inquiry, custom gifting request, or feedback? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Info + Map Placeholder */}
          <div className="contact-info-panel">
            <div className="contact-info-cards">
              <div className="contact-card">
                <span className="contact-card-icon">📞</span>
                <div>
                  <h4>Contact Number</h4>
                  <a href="tel:+919876543210">+91 98765 43210</a>
                </div>
              </div>
              <div className="contact-card">
                <span className="contact-card-icon">✉️</span>
                <div>
                  <h4>Email Address</h4>
                  <a href="mailto:hello@freshbasket.in">hello@freshbasket.in</a>
                </div>
              </div>
              <div className="contact-card">
                <span className="contact-card-icon">📍</span>
                <div>
                  <h4>Shop Address</h4>
                  <p>42 Orchard Lane, Green Valley Market, MG Road, Bengaluru 560001</p>
                </div>
              </div>
              <div className="contact-card">
                <span className="contact-card-icon">🕒</span>
                <div>
                  <h4>Opening Hours</h4>
                  <p>Mon – Sun: 7:00 AM – 9:30 PM (Same-day delivery)</p>
                </div>
              </div>
            </div>

            {/* Clean Google Maps Placeholder Card */}
            <div className="map-placeholder" aria-label="Store location map">
              <div className="map-grid-bg" aria-hidden="true" />
              <div className="map-pin-content">
                <span className="map-pin">📍</span>
                <strong>Fresh Basket Flagship Store</strong>
                <small>42 Orchard Lane, MG Road, Bengaluru</small>
                <a
                  href="https://maps.google.com/?q=MG+Road+Bengaluru"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-sm map-btn"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
            <h3>Send Us a Message 🍋</h3>
            <p>Our freshness support team replies within 2 business hours.</p>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="contactName">Your Name</label>
                <input
                  id="contactName"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contactPhone">Phone Number</label>
                <input
                  id="contactPhone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contactEmail">Email Address</label>
              <input
                id="contactEmail"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contactMessage">Message</label>
              <textarea
                id="contactMessage"
                name="message"
                rows="4"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us what fruits or gift boxes you're looking for..."
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
