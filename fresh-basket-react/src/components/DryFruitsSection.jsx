import React from 'react';
import { DRY_FRUITS } from '../data/fruits.js';
import ProductCard from './ProductCard.jsx';

export default function DryFruitsSection({
  wishlist,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) {
  return (
    <section className="section dryfruits-section" id="dryfruits">
      <div className="container">
        <div className="section-header">
          <span className="section-tag tag-orange">Premium Pantry</span>
          <h2 className="section-title">Dry Fruits Collection</h2>
          <p className="section-desc">
            Hand-sorted almonds, cashews, pistachios, walnuts, figs, and roasted makhana. Choose your pack size: <strong>100g, 250g, 500g, or 1kg</strong>.
          </p>
        </div>

        <div className="products-grid">
          {DRY_FRUITS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.includes(product.id)}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
