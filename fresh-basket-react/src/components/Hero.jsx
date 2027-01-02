import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero3DCanvas from './Hero3DCanvas.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ introDone }) {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const visualRef = useRef(null);

  useEffect(() => {
    if (!introDone || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = contentRef.current?.querySelectorAll('.hero-anim');
      if (items && items.length) {
        gsap.fromTo(
          items,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      gsap.fromTo(
        visualRef.current,
        { scale: 0.88, opacity: 0, y: 24 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 1.05,
          delay: 0.18,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // Subtle scroll-triggered parallax for floating fruit accents
      gsap.to('.floating-fruit', {
        y: -55,
        rotation: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [introDone]);

  return (
    <section className="hero hero-emerald" id="home" ref={sectionRef}>
      <div className="hero-blob hero-blob-1" aria-hidden="true" />
      <div className="hero-blob hero-blob-2" aria-hidden="true" />
      <span className="floating-fruit ff-1" aria-hidden="true">🍊</span>
      <span className="floating-fruit ff-2" aria-hidden="true">🍓</span>
      <span className="floating-fruit ff-3" aria-hidden="true">🥝</span>
      <span className="floating-fruit ff-4" aria-hidden="true">🍃</span>

      <div className="container hero-container">
        <div className="hero-content" ref={contentRef}>
          <div className="hero-pill hero-anim">
            <span className="pill-dot" />
            100% Farm-Fresh &bull; Harvested Daily
          </div>
          <h1 className="hero-title hero-anim">
            Fresh Fruits, <br />
            <span className="highlight-green">Fresh Happiness</span>
          </h1>
          <p className="hero-subtitle hero-anim">
            Hand-picked fresh, seasonal, and 100% organic fruits delivered farm-to-doorstep
            every morning. Nourish your family with nature&apos;s finest harvest.
          </p>
          <div className="hero-buttons hero-anim">
            <a href="#shop" className="btn btn-primary btn-lg hero-shop-btn">
              Shop Now
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="btn-arrow">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a href="#dryfruits" className="btn btn-outline btn-lg">
              Explore Collection
            </a>
          </div>

          <div className="hero-stats hero-anim">
            <div className="stat-item">
              <strong>150+</strong>
              <span>Fresh Varieties</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <strong>25k+</strong>
              <span>Happy Customers</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <strong>4.9★</strong>
              <span>Average Rating</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" ref={visualRef}>
          <div className="hero-3d-stage">
            <Hero3DCanvas />
          </div>
          <div className="float-badge float-badge-top">
            <span className="float-emoji">🚚</span>
            <div>
              <strong>Express Delivery</strong>
              <small>Within 2 hours</small>
            </div>
          </div>
          <div className="float-badge float-badge-bottom">
            <span className="float-emoji">🌿</span>
            <div>
              <strong>100% Organic</strong>
              <small>Zero preservatives</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
