import React, { useState, useEffect } from 'react';
import { formatINR } from '../data/fruits.js';

export default function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product]);

  if (!product) return null;

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  function handleAdd() {
    onAddToCart(product.id, qty);
    onClose();
  }

  return (
    <div
      className="modal-overlay open"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box quick-view-modal">
        <button className="close-btn qv-close" onClick={onClose} aria-label="Close quick view">
          &times;
        </button>

        <div className="qv-grid">
          <div className="qv-media">
            <span className="discount-badge">{discount}% OFF</span>
            <img src={product.image} alt={product.name} />
          </div>

          <div className="qv-content">
            <div className="qv-meta">
              <span className="product-category-label">{product.categoryLabel}</span>
              <span className="product-rating">★ {product.rating.toFixed(1)}</span>
            </div>

            <h3 className="qv-title">{product.name}</h3>
            <p className="qv-subtitle">{product.subtitle}</p>

            <div className="qv-price-row">
              <span className="qv-price">{formatINR(product.price)}</span>
              <span className="price-original">{formatINR(product.originalPrice)}</span>
              <span className="qv-unit">/ {product.unit}</span>
            </div>

            <p className="qv-desc">
              {product.description ||
                'Freshly harvested and hand-inspected for peak sweetness, aroma, and crispness.'}
            </p>

            <div className="qv-badges-row">
              <span>🌿 100% Natural</span>
              {product.origin && <span>📍 {product.origin}</span>}
              <span>🚚 2h Delivery</span>
            </div>

            <div className="qv-actions">
              <div className="qv-qty">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="qty-value">{qty}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button type="button" className="btn btn-primary qv-add-btn" onClick={handleAdd}>
                Add to Cart &bull; {formatINR(product.price * qty)}
              </button>

              <button
                type="button"
                className={`icon-btn qv-wish-btn ${isWishlisted ? 'qv-wish-active' : ''}`}
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <svg viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
