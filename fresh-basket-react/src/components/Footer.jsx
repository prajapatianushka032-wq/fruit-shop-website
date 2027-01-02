import React, { useState } from 'react';

export default function Footer({ onSelectCategory, onSubscribe }) {
  const [email, setEmail] = useState('');

  function handleFooterSub(e) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      onSubscribe?.(null);
      return;
    }
    onSubscribe?.(trimmed);
    setEmail('');
  }

  return (
    <footer className="footer">
      <div className="container footer-grid footer-grid-5">
        {/* Brand */}
        <div className="footer-col footer-brand">
          <a href="#home" className="logo footer-logo">
            <span className="logo-icon" aria-hidden="true">
              <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="18" fill="#2EA054" />
                <path d="M18 9C18 9 20.5 6 24 6.5C24 10 21.5 12.2 18 12.2C18 10.6 18 9 18 9Z" fill="#FFF7D6" />
                <path d="M18 12.5C13 12.5 9.5 15.8 9.5 20.4C9.5 25.1 13.3 28.5 18 28.5C22.7 28.5 26.5 25.1 26.5 20.4C26.5 15.8 23 12.5 18 12.5Z" fill="#FFFFFF" />
                <path d="M13 20C13 17.5 14.8 15.8 17 15.4" stroke="#F5821F" strokeWidth="2" strokeLinecap="round" />
                <circle cx="21.5" cy="18.2" r="1.4" fill="#F5821F" />
              </svg>
            </span>
            <span className="logo-text">
              Fresh<span className="logo-accent-light">Basket</span>
              <small>Fresh Fruit Store</small>
            </span>
          </a>
          <p className="footer-desc">
            India&apos;s trusted online fruit store delivering farm-fresh, organic, and seasonal fruits plus royal dry fruits straight to your home.
          </p>
          <div className="social-links" aria-label="Social Media">
            <a href="#contact" className="social-link" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
            </a>
            <a href="#contact" className="social-link" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
            </a>
            <a href="#contact" className="social-link" aria-label="Twitter / X">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg>
            </a>
            <a href="#contact" className="social-link" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#shop">Shop Fruits</a></li>
            <li><a href="#dryfruits">Dry Fruits</a></li>
            <li><a href="#combos">Combo Packs</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Product Categories */}
        <div className="footer-col">
          <h4>Categories</h4>
          <ul>
            <li><button type="button" className="footer-link-btn" onClick={() => onSelectCategory?.('fresh')}>Fresh Fruits</button></li>
            <li><button type="button" className="footer-link-btn" onClick={() => onSelectCategory?.('organic')}>Organic Fruits</button></li>
            <li><button type="button" className="footer-link-btn" onClick={() => onSelectCategory?.('seasonal')}>Seasonal Fruits</button></li>
            <li><button type="button" className="footer-link-btn" onClick={() => onSelectCategory?.('dry')}>Dry Fruits</button></li>
            <li><button type="button" className="footer-link-btn" onClick={() => onSelectCategory?.('combos')}>Gift Combos</button></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h4>Contact Info</h4>
          <ul className="contact-list">
            <li><span className="contact-emoji">📞</span><a href="tel:+919876543210">+91 98765 43210</a></li>
            <li><span className="contact-emoji">✉️</span><a href="mailto:hello@freshbasket.in">hello@freshbasket.in</a></li>
            <li><span className="contact-emoji">📍</span><span>42 Orchard Lane, MG Road, Bengaluru 560001</span></li>
            <li><span className="contact-emoji">🕒</span><span>7:00 AM – 9:30 PM Daily</span></li>
          </ul>
        </div>

        {/* Mini Newsletter */}
        <div className="footer-col">
          <h4>Newsletter</h4>
          <p className="footer-mini-desc">Get fresh harvest alerts &amp; exclusive combo offers.</p>
          <form className="footer-newsletter" onSubmit={handleFooterSub} noValidate>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email..."
              aria-label="Footer newsletter email"
            />
            <button type="submit" className="btn btn-orange btn-sm">Join</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; 2027 Fresh Basket – Fresh Fruit Store. All rights reserved.</p>
          <div className="payment-methods" aria-label="Accepted payment methods">
            <span className="payment-label">We Accept:</span>
            <span className="pay-badge">UPI</span>
            <span className="pay-badge">VISA</span>
            <span className="pay-badge">Mastercard</span>
            <span className="pay-badge">PayPal</span>
            <span className="pay-badge">COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
