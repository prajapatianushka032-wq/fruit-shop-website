import React from 'react';

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#shop', label: 'Shop' },
  { href: '#categories', label: 'Categories' },
  { href: '#offers', label: 'Special Offers' },
  { href: '#about', label: 'About Us' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];

export default function MobileDrawer({ isOpen, onClose, onOpenAuth }) {
  return (
    <div className={`mobile-drawer ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
      <div className="mobile-drawer-header">
        <span className="logo-text">
          Fresh<span className="logo-accent">Basket</span>
        </span>
        <button className="close-btn" onClick={onClose} aria-label="Close menu">&times;</button>
      </div>
      <nav className="mobile-nav-links">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="mobile-nav-link" onClick={onClose}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="mobile-drawer-footer">
        <button className="btn btn-primary btn-block" onClick={onOpenAuth}>
          Login / Sign Up
        </button>
      </div>
    </div>
  );
}
