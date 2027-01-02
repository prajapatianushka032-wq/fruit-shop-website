import React from 'react';
import { ALL_ITEMS, formatINR, getPackPrice } from '../data/fruits.js';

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
      if (!item) return null;
      const unitPrice = entry.pack ? getPackPrice(item.price, entry.pack) : item.price;
      const unitOriginal = entry.pack
        ? getPackPrice(item.originalPrice, entry.pack)
        : item.originalPrice;
      return {
        ...item,
        cartKey: entry.cartKey || entry.id,
        pack: entry.pack,
        unitPrice,
        unitOriginal,
        qty: entry.qty,
      };
    })
    .filter(Boolean);

  const totalItems = enriched.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = enriched.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
  const originalTotal = enriched.reduce((sum, i) => sum + i.unitOriginal * i.qty, 0);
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
            <p>Add some juicy, farm-fresh fruits or dry fruits to get started!</p>
          </div>
        ) : (
          enriched.map((item) => (
            <div key={item.cartKey} className="drawer-item">
              <img src={item.image} alt={item.name} />
              <div className="drawer-item-info">
                <h4>
                  {item.name}{' '}
                  {item.pack && <small className="cart-pack-tag">{item.pack}</small>}
                </h4>
                <div className="drawer-item-price">{formatINR(item.unitPrice * item.qty)}</div>
                <div className="qty-controls">
                  <button className="qty-btn" onClick={() => onUpdateQty(item.cartKey, -1)} aria-label="Decrease quantity">−</button>
                  <span className="qty-value">{item.qty}</span>
                  <button className="qty-btn" onClick={() => onUpdateQty(item.cartKey, 1)} aria-label="Increase quantity">+</button>
                </div>
              </div>
              <button className="remove-btn" onClick={() => onRemove(item.cartKey)}>Remove</button>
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
