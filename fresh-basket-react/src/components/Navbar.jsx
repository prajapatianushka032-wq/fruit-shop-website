import React from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Fruits' },
  { id: 'dryfruits', label: 'Dry Fruits' },
  { id: 'combos', label: 'Combos' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  scrolled,
  activeSection,
  cartCount,
  wishlistCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
  onOpenAuth,
  onOpenMobile,
}) {
  return (
    <>
      <div className="announcement-bar">
        <div className="container announcement-inner">
          <span>
            🍊 Free Express Delivery on orders above ₹499 &bull; Use code{' '}
            <strong>FRESH20</strong> for 20% off your first basket!
          </span>
        </div>
      </div>

      <header className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container nav-container">
          <a href="#home" className="logo" aria-label="Fresh Basket Home">
            <span className="logo-icon" aria-hidden="true">
              <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="18" fill="url(#logoGradReact)" />
                <path
                  d="M18 9C18 9 20.5 6 24 6.5C24 10 21.5 12.2 18 12.2C18 10.6 18 9 18 9Z"
                  fill="#FFF7D6"
                />
                <path
                  d="M18 12.5C13 12.5 9.5 15.8 9.5 20.4C9.5 25.1 13.3 28.5 18 28.5C22.7 28.5 26.5 25.1 26.5 20.4C26.5 15.8 23 12.5 18 12.5Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M13 20C13 17.5 14.8 15.8 17 15.4"
                  stroke="#F5821F"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="21.5" cy="18.2" r="1.4" fill="#F5821F" />
                <defs>
                  <linearGradient
                    id="logoGradReact"
                    x1="0"
                    y1="0"
                    x2="36"
                    y2="36"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#2EA054" />
                    <stop offset="1" stopColor="#176933" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span className="logo-text">
              Fresh<span className="logo-accent">Basket</span>
              <small>Fresh Fruit Store</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={onOpenSearch}
              aria-label="Search fruits"
              title="Search"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <button
              className="icon-btn"
              onClick={onOpenWishlist}
              aria-label="Open wishlist"
              title="Wishlist"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <span className="badge">{wishlistCount}</span>
            </button>

            <button
              className="icon-btn cart-icon-btn"
              onClick={onOpenCart}
              aria-label="Open shopping cart"
              title="Shopping Cart"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="badge badge-orange">{cartCount}</span>
            </button>

            <button className="btn btn-primary btn-sm nav-login-btn" onClick={onOpenAuth}>
              Login / Sign Up
            </button>

            <button
              className="mobile-toggle"
              onClick={onOpenMobile}
              aria-label="Toggle navigation menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
