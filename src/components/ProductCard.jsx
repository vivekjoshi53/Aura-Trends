import React from 'react';

export default function ProductCard({ product, onViewDetails, onQuickAdd }) {
  // Generate star rating display
  const renderStars = (rating) => {
    const stars = [];
    const floor = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= floor) {
        stars.push(<span key={i}>&#9733;</span>); // Filled star
      } else if (i - rating < 1) {
        stars.push(<span key={i} style={{ opacity: 0.5 }}>&#9733;</span>); // Half/partial star
      } else {
        stars.push(<span key={i} style={{ opacity: 0.2 }}>&#9733;</span>); // Empty star
      }
    }
    return stars;
  };

  return (
    <div className="product-card glass-panel glass-panel-hover">
      {/* Product Image Container */}
      <div className="product-image-container">
        {product.badge && (
          <span className={`product-badge badge-tag ${
            product.badge.includes('New') || product.badge.includes('Trending')
              ? 'badge-accent'
              : 'badge-primary'
          }`}>
            {product.badge}
          </span>
        )}
        <img
          className="product-image"
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
        {/* Quick View Hover Overlay */}
        <div className="quick-view-overlay">
          <button
            className="btn btn-primary"
            onClick={() => onViewDetails(product)}
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="product-info">
        <div className="product-meta">
          <span className="modal-category" style={{ fontSize: '0.72rem' }}>
            {product.category}
          </span>
          <div className="product-rating">
            {renderStars(product.rating)}
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginLeft: '4px' }}>
              ({product.reviewsCount})
            </span>
          </div>
        </div>

        <h3 className="product-name" onClick={() => onViewDetails(product)}>
          {product.name}
        </h3>

        <div className="product-price-row">
          <span className="product-price">₹{product.price}</span>
          <button
            className="btn btn-secondary"
            onClick={() => onQuickAdd(product)}
            style={{ padding: '8px 14px', fontSize: '0.82rem', gap: '4px' }}
            aria-label={`Quick add ${product.name} to cart`}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
