import React, { useState } from 'react';

export default function Newsletter({ onSubscribe }) {
  const [email, setEmail] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      onSubscribe(null);
      return;
    }
    onSubscribe(trimmed);
    setEmail('');
  }

  return (
    <section className="section newsletter-section">
      <div className="container">
        <div className="newsletter-card">
          <div className="newsletter-deco-1" aria-hidden="true">🍋</div>
          <div className="newsletter-deco-2" aria-hidden="true">🍇</div>
          <span className="section-tag tag-light">Join Our Club</span>
          <h2 className="newsletter-title">Stay Fresh With Us!</h2>
          <p className="newsletter-desc">
            Subscribe for exclusive seasonal harvest alerts, healthy smoothie recipes, and 15% off your next fruit basket.
          </p>
          <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              aria-label="Email address"
              required
            />
            <button type="submit" className="btn btn-orange btn-lg">
              Subscribe
            </button>
          </form>
          <p className="newsletter-note">No spam, ever. Unsubscribe anytime with one click.</p>
        </div>
      </div>
    </section>
  );
}
