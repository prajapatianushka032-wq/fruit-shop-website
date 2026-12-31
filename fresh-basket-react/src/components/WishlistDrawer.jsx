import React from 'react';
import { ALL_ITEMS, formatINR } from '../data/fruits.js';

export default function WishlistDrawer({
  isOpen,
  wishlist,
  onClose,
  onAddToCart,
  onToggleWishlist,
}) {
  const items = wishlist
    .map((id) => ALL_ITEMS.find((i) => i.id === id))
    .filter(Boolean);

  return (
    <aside className={`side-drawer ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen} aria-label="Wishlist">
      <div className="drawer-header">
        <div>
          <h3>Saved Wishlist</h3>
          <small>{items.length} favorite fruit{items.length === 1 ? '' : 's'}</small>
        </div>
        <button className="close-btn" onClick={onClose} aria-label="Close wishlist">&times;</button>
      </div>

      <div className="drawer-body">
        {items.length === 0 ? (
          <div className="drawer-empty">
            <span>💚</span>
            <strong>No favorites saved yet</strong>
            <p>Tap the heart icon on any fruit to save it for later.</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="drawer-item">
              <img src={item.image} alt={item.name} />
              <div className="drawer-item-info">
                <h4>{item.name}</h4>
                <div className="drawer-item-price">
                  {formatINR(item.price)}/{item.unit}
                </div>
                <div className="qty-controls">
                  <button className="add-cart-btn" onClick={() => onAddToCart(item.id)}>
                    Add to Cart
                  </button>
                </div>
              </div>
              <button className="remove-btn" onClick={() => onToggleWishlist(item.id)}>Remove</button>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
