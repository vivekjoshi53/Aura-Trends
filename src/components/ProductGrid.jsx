import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({
  products,
  onViewDetails,
  onQuickAdd,
  onResetFilters
}) {
  if (products.length === 0) {
    return (
      <div className="empty-state glass-panel">
        <div className="empty-state-icon">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        </div>
        <h3 className="empty-state-title">No apparel items found</h3>
        <p className="empty-state-desc">
          Try expanding your search query, adjusting your price range filter, or choosing different sizes.
        </p>
        <button
          className="btn btn-primary"
          onClick={onResetFilters}
        >
          Reset All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onViewDetails={onViewDetails}
          onQuickAdd={onQuickAdd}
        />
      ))}
    </div>
  );
}
