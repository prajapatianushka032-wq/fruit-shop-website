import React from 'react';
import { COMBOS, formatINR } from '../data/fruits.js';

export default function CombosSection({
  wishlist,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) {
  return (
    <section className="section combos-section" id="combos">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Value Packs &amp; Gifting</span>
          <h2 className="section-title">Curated Fruit &amp; Dry Fruit Combos</h2>
          <p className="section-desc">
            Thoughtfully curated baskets designed for daily family nutrition, breakfasts, and festive gifting — with extra combo savings.
          </p>
        </div>

        <div className="combos-grid">
          {COMBOS.map((combo) => {
            const discount = Math.round(
              ((combo.originalPrice - combo.price) / combo.originalPrice) * 100
            );
            const isFav = wishlist.includes(combo.id);

            return (
              <article key={combo.id} className="combo-card">
                <div className="combo-card-media">
                  <span className="discount-badge">{discount}% OFF</span>
                  <button
                    className={`wishlist-btn ${isFav ? 'active' : ''}`}
                    onClick={() => onToggleWishlist(combo.id)}
                    aria-label={isFav ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                  <img src={combo.image} alt={combo.name} loading="lazy" />
                  <button
                    type="button"
                    className="quick-view-btn"
                    onClick={() => onQuickView(combo)}
                  >
                    Quick View
                  </button>
                </div>
                <div className="combo-card-body">
                  <div className="product-meta">
                    <span className="product-category-label">Combo Pack</span>
                    <span className="product-rating">★ {combo.rating.toFixed(1)}</span>
                  </div>
                  <h3>{combo.name}</h3>
                  <p className="combo-card-sub">{combo.subtitle}</p>
                  <div className="combo-card-footer">
                    <div className="price-wrap">
                      <span className="price-current">{formatINR(combo.price)}</span>
                      <span className="price-original">{formatINR(combo.originalPrice)}</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onAddToCart(combo.id, 1)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
