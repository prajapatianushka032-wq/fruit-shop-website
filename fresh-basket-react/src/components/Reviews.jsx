import React from 'react';
import { REVIEWS } from '../data/fruits.js';

export default function Reviews() {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">Loved by Fruit Lovers</h2>
          <p className="section-desc">
            See what our happy families and health enthusiasts say about their weekly Fresh Basket deliveries.
          </p>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((review) => (
            <article key={review.id} className="review-card">
              <div className="review-stars" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <p className="review-text">"{review.text}"</p>
              <div className="reviewer">
                <img src={review.avatar} alt={review.name} loading="lazy" />
                <div>
                  <strong>{review.name}</strong>
                  <span>{review.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
