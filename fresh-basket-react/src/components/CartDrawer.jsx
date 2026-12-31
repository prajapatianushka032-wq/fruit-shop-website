import React from 'react';
import { ALL_ITEMS, formatINR } from '../data/fruits.js';

export default function CartDrawer({
  isOpen,
  cart,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
}) {
  const enriched = cart
    .map((entry) => {
      const item = ALL_ITEMS.find((i) => i.id === entry.id);
      return item ? { ...item, qty: entry.qty } : null;
    })
    .filter(Boolean);

  const totalItems = enriched.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = enriched.reduce((sum, i) => sum + i.price * i.qty, 0);
  const originalTotal = enriched.reduce((sum, i) => sum + i.originalPrice * i.qty, 0);
  const savings = Math.max(0, originalTotal - subtotal);

  return (
    <aside className={`side-drawer ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen} aria-label="Shopping Cart">
      <div className="drawer-header">
        <div>
          <h3>Your Basket</h3>
          <small>{totalItems} item{totalItems === 1 ? '' : 's'} selected</small>
        </div>
        <button className="close-btn" onClick={onClose} aria-label="Close cart">&times;</button>
      </div>

      <div className="drawer-body">
        {enriched.length === 0 ? (
          <div className="drawer-empty">
            <span>🧺</span>
            <strong>Your basket is empty</strong>
            <p>Add some juicy, farm-fresh fruits to get started!</p>
          </div>
        ) : (
          enriched.map((item) => (
            <div key={item.id} className="drawer-item">
              <img src={item.image} alt={item.name} />
              <div className="drawer-item-info">
                <h4>{item.name}</h4>
                <div className="drawer-item-price">{formatINR(item.price * item.qty)}</div>
                <div className="qty-controls">
                  <button className="qty-btn" onClick={() => onUpdateQty(item.id, -1)} aria-label="Decrease quantity">−</button>
                  <span className="qty-value">{item.qty}</span>
                  <button className="qty-btn" onClick={() => onUpdateQty(item.id, 1)} aria-label="Increase quantity">+</button>
                </div>
              </div>
              <button className="remove-btn" onClick={() => onRemove(item.id)}>Remove</button>
            </div>
          ))
        )}
      </div>

      {enriched.length > 0 && (
        <div className="drawer-footer">
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <strong>{formatINR(subtotal)}</strong>
          </div>
          <div className="cart-summary-row savings-row">
            <span>Discount / You Save</span>
            <strong>{formatINR(savings)}</strong>
          </div>
          <div className="cart-summary-row" style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: 14 }}>
            <span>Total</span>
            <strong>{formatINR(subtotal)}</strong>
          </div>
          <button className="btn btn-primary btn-block btn-lg" onClick={() => onCheckout(subtotal)}>
            Proceed to Checkout
          </button>
        </div>
      )}
    </aside>
  );
}
