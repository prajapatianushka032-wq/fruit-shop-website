import React, { useState, useMemo } from 'react';
import { FILTER_TABS, PRODUCTS } from '../data/fruits.js';
import ProductCard from './ProductCard.jsx';

export default function ProductsSection({
  activeFilter,
  onChangeFilter,
  wishlist,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const visibleProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((p) => {
      const matchesCategory =
        activeFilter === 'all' ||
        p.category === activeFilter ||
        (p.tags && p.tags.includes(activeFilter));

      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }

    return sorted;
  }, [activeFilter, searchQuery, sortBy]);

  return (
    <section className="section products-section" id="shop">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Fresh Picks</span>
          <h2 className="section-title">Featured Fruits</h2>
          <p className="section-desc">
            Hand-selected today for peak sweetness, vibrant color, and unbeatable farm-to-table value.
          </p>
        </div>

        {/* Inline Search & Sort Toolbar */}
        <div className="shop-toolbar">
          <div className="shop-search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fruits (e.g. Apple, Mango, Organic)..."
              aria-label="Search featured fruits"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                &times;
              </button>
            )}
          </div>

          <div className="shop-sort-box">
            <label htmlFor="sortSelect">Sort by:</label>
            <select
              id="sortSelect"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="filter-bar" role="tablist" aria-label="Filter fruits by category">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              className={`filter-btn ${activeFilter === tab.id ? 'active' : ''}`}
              role="tab"
              aria-selected={activeFilter === tab.id}
              onClick={() => onChangeFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {visibleProducts.length === 0 ? (
            <div className="empty-filter-msg">
              <h3>No matching fruits found 🌿</h3>
              <p>
                Try another search term or click{' '}
                <button
                  type="button"
                  className="inline-reset-btn"
                  onClick={() => {
                    setSearchQuery('');
                    setSortBy('featured');
                    onChangeFilter('all');
                  }}
                >
                  Reset Filters
                </button>
                .
              </p>
            </div>
          ) : (
            visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
