import React, { useEffect, useState } from 'react';
import { COMBOS, SPECIAL_COMBO_IMAGE, formatINR } from '../data/fruits.js';

export default function SpecialOffers({ onAddToCart }) {
  const [secondsLeft, setSecondsLeft] = useState(8 * 3600 + 42 * 60 + 19);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 0 ? 12 * 3600 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section className="section offers-section" id="offers">
      <div className="container">
        <div className="offer-banner">
          <div className="offer-content">
            <span className="offer-badge">🔥 Limited Time Offer</span>
            <h2 className="offer-title">Fresh Deals Just For You!</h2>
            <p className="offer-desc">
              Save up to <strong>30% OFF</strong> on curated family fruit combo boxes harvested fresh every morning. Stock up on vitamins and sweetness for the whole week!
            </p>

            <div className="combo-list">
              {COMBOS.slice(0, 2).map((combo) => (
                <div key={combo.id} className="combo-chip">
                  <div>
                    <strong>{combo.name}</strong>
                    <span>{combo.subtitle}</span>
                  </div>
                  <div className="combo-chip-price">
                    <span className="old">{formatINR(combo.originalPrice)}</span>
                    <span className="new">{formatINR(combo.price)}</span>
                    <button
                      className="chip-add-btn"
                      onClick={() => onAddToCart(combo.id)}
                      aria-label={`Add ${combo.name} to cart`}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="offer-countdown" aria-label="Offer ends in">
              <div className="time-box">
                <span>{hours}</span>
                <small>Hours</small>
              </div>
              <span className="time-sep">:</span>
              <div className="time-box">
                <span>{mins}</span>
                <small>Mins</small>
              </div>
              <span className="time-sep">:</span>
              <div className="time-box">
                <span>{secs}</span>
                <small>Secs</small>
              </div>
              <a href="#shop" className="btn btn-orange btn-lg offer-cta">
                Shop Now
              </a>
            </div>
          </div>

          <div className="offer-visual">
            <div className="offer-discount-circle">
              <strong>30%</strong>
              <span>OFF</span>
            </div>
            <img
              src={SPECIAL_COMBO_IMAGE}
              alt="Fresh colorful mixed fruit combo box"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
