import React, { useState, useEffect, useRef } from 'react';
import { ALL_ITEMS, PRODUCTS, formatINR } from '../data/fruits.js';

export default function SearchModal({ isOpen, onClose, onAddToCart }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen]);

  const q = query.trim().toLowerCase();
  const matches = q
    ? ALL_ITEMS.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          (item.subtitle && item.subtitle.toLowerCase().includes(q))
      )
    : PRODUCTS.slice(0, 6);

  return (
    <div
      className={`modal-overlay ${isOpen ? 'open' : ''}`}
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Search fruits"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box search-modal-box">
        <div className="modal-header">
          <h3>Search Fresh Fruits</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close search">&times;</button>
        </div>

        <div className="search-input-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Apple, Mango, Organic, Strawberry..."
            autoComplete="off"
          />
        </div>

        <div className="search-results">
          {matches.length === 0 ? (
            <div className="drawer-empty">
              <span>🔍</span>
              <strong>No fruits found for "{query}"</strong>
              <p>Try searching for Apple, Mango, Banana, or Organic.</p>
            </div>
          ) : (
            matches.map((item) => (
              <div key={item.id} className="drawer-item">
                <img src={item.image} alt={item.name} />
                <div className="drawer-item-info">
                  <h4>{item.name}</h4>
                  <div className="drawer-item-price">
                    {formatINR(item.price)}/{item.unit}{' '}
                    <small style={{ color: '#6c7d70', fontWeight: 500 }}>
                      • {item.categoryLabel}
                    </small>
                  </div>
                </div>
                <button className="add-cart-btn" onClick={() => onAddToCart(item.id)}>
                  Add
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
