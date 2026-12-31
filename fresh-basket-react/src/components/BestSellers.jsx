import React from 'react';
import { PRODUCTS } from '../data/fruits.js';
import ProductCard from './ProductCard.jsx';

export default function BestSellers({
  wishlist,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) {
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller);

  return (
    <section className="section bestsellers-section" id="bestsellers">
      <div className="container">
        <div className="section-header">
          <span className="section-tag tag-orange">Customer Favorites</span>
          <h2 className="section-title">Best Sellers</h2>
          <p className="section-desc">
            Our most-loved, fastest-selling harvests ordered fresh by families every single day.
          </p>
        </div>

        <div className="products-grid">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.includes(product.id)}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
              showBestSellerBadge
            />
          ))}
        </div>
      </div>
    </section>
  );
}
