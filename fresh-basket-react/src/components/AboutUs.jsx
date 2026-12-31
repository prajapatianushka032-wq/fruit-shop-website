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
          <span className="section-tag">About Us</span>
          <h2 className="section-title">Bringing Nature's Freshness to You</h2>
          <p className="about-text">
            At <strong>Fresh Basket</strong>, we believe eating healthy should be effortless, joyful, and delicious.
            What started as a small neighborhood fruit stand has grown into a trusted online fruit store partnering with over 40 certified local orchards and organic farms.
          </p>
          <p className="about-text">
            Every single apple, mango, and berry goes through a careful hand-inspection process before it enters your basket — ensuring only the ripest, juiciest harvests reach your kitchen table.
          </p>

          <ul className="about-highlights">
            <li>
              <span className="check-icon">✓</span> Zero artificial ripening or chemical coatings
            </li>
            <li>
              <span className="check-icon">✓</span> Eco-friendly recyclable kraft packaging
            </li>
            <li>
              <span className="check-icon">✓</span> 100% Freshness Guarantee or instant replacement
            </li>
          </ul>

          <button className="btn btn-primary btn-lg" onClick={onLearnMore}>
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
