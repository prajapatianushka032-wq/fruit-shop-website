import React, { useState, useEffect } from 'react';
import { REVIEWS } from '../data/fruits.js';

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = REVIEWS.length;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, total]);

  function prev() {
    setActiveIndex((i) => (i - 1 + total) % total);
  }

  function next() {
    setActiveIndex((i) => (i + 1) % total);
  }

  // Show 3 slides at a time on desktop using modular wrapping
  const visibleIndices = [
    activeIndex % total,
    (activeIndex + 1) % total,
    (activeIndex + 2) % total,
  ];

  return (
    <section
      className="section reviews-section"
      id="reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-desc">
            Trusted by thousands of Indian families who love farm-fresh fruits and premium dry fruits delivered daily.
          </p>
        </div>

        <div className="carousel-wrapper">
          <button
            type="button"
            className="carousel-arrow carousel-prev"
            onClick={prev}
            aria-label="Previous reviews"
          >
            ‹
          </button>

          <div className="reviews-grid carousel-grid">
            {visibleIndices.map((idx, pos) => {
              const review = REVIEWS[idx];
              return (
                <article
                  key={`${review.id}-${pos}`}
                  className={`review-card ${pos === 1 ? 'review-featured' : ''}`}
                >
                  <div className="review-stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                  <p className="review-text">&ldquo;{review.text}&rdquo;</p>
                  <div className="reviewer">
                    <img src={review.avatar} alt={review.name} loading="lazy" />
                    <div>
                      <strong>{review.name}</strong>
                      <span>{review.role}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="carousel-arrow carousel-next"
            onClick={next}
            aria-label="Next reviews"
          >
            ›
          </button>
        </div>

        <div className="carousel-dots" role="tablist" aria-label="Review slides">
          {REVIEWS.map((r, i) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              className={`carousel-dot ${i === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`View review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
