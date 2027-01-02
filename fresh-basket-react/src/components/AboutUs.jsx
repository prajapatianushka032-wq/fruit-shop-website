import React from 'react';
import { ABOUT_IMAGE } from '../data/fruits.js';

export default function AboutUs({ onLearnMore }) {
  return (
    <section className="section about-section" id="about">
      <div className="container about-container">
        <div className="about-visual">
          <div className="about-img-wrap">
            <img
              src={ABOUT_IMAGE}
              alt="Fresh Basket boutique fruit market filled with wooden crates of colorful fruits"
              loading="lazy"
            />
          </div>
          <div className="about-experience-card">
            <strong>12+</strong>
            <span>
              Years Serving
              <br />
              Freshness
            </span>
          </div>
        </div>

        <div className="about-content">
          <span className="section-tag">Our Story</span>
          <h2 className="section-title">Bringing Nature&apos;s Freshness to You</h2>
          <p className="about-text">
            Founded with a simple mission — to deliver real, farm-fresh fruits without cold-storage delays — <strong>Fresh Basket</strong> partners directly with over 40 certified orchards and organic farms across India.
          </p>
          <p className="about-text">
            From crisp Kashmiri apples and Ratnagiri mangoes to hand-sorted dry fruits, every item is checked for natural sweetness, aroma, and quality before leaving our store.
          </p>

          <div className="about-pillars">
            <div className="pillar-item">
              <span>🍎</span>
              <div>
                <strong>100% Fresh Fruits</strong>
                <small>Harvested daily at peak ripeness</small>
              </div>
            </div>
            <div className="pillar-item">
              <span>🌿</span>
              <div>
                <strong>Organic Quality</strong>
                <small>Zero chemical coatings or waxes</small>
              </div>
            </div>
            <div className="pillar-item">
              <span>🚚</span>
              <div>
                <strong>Farm Fresh Delivery</strong>
                <small>Chilled doorstep drop in 2 hours</small>
              </div>
            </div>
            <div className="pillar-item">
              <span>✅</span>
              <div>
                <strong>Quality Assurance</strong>
                <small>Instant replacement guarantee</small>
              </div>
            </div>
          </div>

          <button className="btn btn-primary btn-lg" onClick={onLearnMore}>
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
