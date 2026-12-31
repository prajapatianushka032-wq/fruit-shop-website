import React from 'react';

export default function AboutModal({ isOpen, onClose, onStartShopping }) {
  return (
    <div
      className={`modal-overlay ${isOpen ? 'open' : ''}`}
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="About Fresh Basket"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box about-modal-box">
        <div className="modal-header">
          <h3>Our Farm-to-Doorstep Story 🌿</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close modal">&times;</button>
        </div>
        <div className="about-modal-body">
          <p>
            Founded in 2014, <strong>Fresh Basket</strong> partners directly with family-owned orchards to eliminate long warehouse storage. Every fruit you order is harvested within 24 hours of dispatch, graded for sweetness, and delivered in chilled eco-friendly boxes.
          </p>
          <div className="story-stats">
            <div><strong>40+</strong><span>Partner Farms</span></div>
            <div><strong>24h</strong><span>Harvest to Door</span></div>
            <div><strong>100%</strong><span>Quality Checked</span></div>
          </div>
          <p>
            Whether you need crisp apples for weekday snacks, organic berries for smoothies, or a premium combo box for family celebrations, Fresh Basket brings nature's finest right to you.
          </p>
          <button className="btn btn-primary btn-block" onClick={onStartShopping}>
            Start Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
