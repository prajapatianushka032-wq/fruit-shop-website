import React from 'react';
import { CATEGORIES } from '../data/fruits.js';

export default function Categories({ onSelectCategory }) {
  return (
    <section className="section categories-section" id="categories">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Shop by Category</span>
          <h2 className="section-title">Explore Our Fresh Collections</h2>
          <p className="section-desc">
            From orchard-picked everyday favorites to curated gift baskets, pick what nourishes your day.
          </p>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className="category-card"
              type="button"
              onClick={() => onSelectCategory(cat.id)}
            >
              <div className="category-img-wrap">
                <img src={cat.image} alt={cat.name} loading="lazy" />
              </div>
              <div className="category-info">
                <h3>{cat.name}</h3>
                <span>{cat.count}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
