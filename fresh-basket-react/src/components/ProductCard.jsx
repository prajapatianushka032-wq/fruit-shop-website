import React, { useState } from 'react';
import { formatINR, PACK_SIZES, getPackPrice } from '../data/fruits.js';

export default function ProductCard({
  product,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
  showBestSellerBadge = false,
}) {
  const [selectedPack, setSelectedPack] = useState('250g');

  const displayPrice = product.isDryFruit
    ? getPackPrice(product.price, selectedPack)
    : product.price;
  const displayOriginal = product.isDryFruit
    ? getPackPrice(product.originalPrice, selectedPack)
    : product.originalPrice;
  const displayUnit = product.isDryFruit ? selectedPack : product.unit;

  const discount = Math.round(
    ((displayOriginal - displayPrice) / displayOriginal) * 100
  );

  function handleAdd() {
    if (product.isDryFruit) {
      onAddToCart(product.id, 1, selectedPack);
    } else {
      onAddToCart(product.id, 1);
    }
  }

  return (
    <article className="product-card">
      <div className="product-media">
        <div className="product-badges">
          <span className="discount-badge">{discount}% OFF</span>
          {showBestSellerBadge && (
            <span className="bestseller-badge">★ Best Seller</span>
          )}
          {product.isNew && !showBestSellerBadge && (
            <span className="new-badge">New</span>
          )}
        </div>
        <button
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={() => onToggleWishlist(product.id)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
        <img
          src={product.image}
          alt={`${product.name} - ${product.subtitle}`}
          loading="lazy"
        />
        {onQuickView && (
          <button
            type="button"
            className="quick-view-btn"
            onClick={() => onQuickView({ ...product, selectedPack: product.isDryFruit ? selectedPack : undefined })}
            aria-label={`Quick view ${product.name}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            Quick View
          </button>
        )}
      </div>

      <div className="product-body">
        <div className="product-meta">
          <span className="product-category-label">{product.categoryLabel}</span>
          <span className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
            ★ {product.rating.toFixed(1)}
          </span>
        </div>
        <h3 className="product-title">{product.name}</h3>
        <p className="product-unit">{product.subtitle}</p>

        {/* Pack size selector for Dry Fruits */}
        {product.isDryFruit && (
          <div className="pack-selector" role="group" aria-label="Select pack size">
            {PACK_SIZES.map((pack) => (
              <button
                key={pack.id}
                type="button"
                className={`pack-pill ${selectedPack === pack.id ? 'active' : ''}`}
                onClick={() => setSelectedPack(pack.id)}
              >
                {pack.label}
              </button>
            ))}
          </div>
        )}

        <div className="product-footer">
          <div className="price-wrap">
            <span className="price-current">
              {formatINR(displayPrice)}
              <small className="price-unit-inline">/{displayUnit}</small>
            </span>
            <span className="price-original">{formatINR(displayOriginal)}</span>
          </div>
          <button className="add-cart-btn" onClick={handleAdd}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
