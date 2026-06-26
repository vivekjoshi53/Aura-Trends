import React, { useState, useEffect } from 'react';

export default function ProductDetailModal({ product, onClose, onAddToCart }) {
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  // Auto-select first available color and size on open
  useEffect(() => {
    if (product) {
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      }
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCart = () => {
    setIsAdding(true);
    onAddToCart(product, selectedSize, selectedColor);
    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  const handleBackdropClick = (e) => {
    if (e.target.className === 'modal-backdrop') {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content glass-panel">
        {/* Close Button */}
        <button
          className="btn btn-icon modal-close-btn"
          onClick={onClose}
          aria-label="Close details"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Left Column: Image */}
        <div className="modal-image-col">
          <img
            className="modal-product-image"
            src={product.image}
            alt={product.name}
          />
        </div>

        {/* Right Column: Spec sheet */}
        <div className="modal-info-col">
          <div>
            <span className="modal-category">{product.category}</span>
            <h2 className="modal-title">{product.name}</h2>
          </div>

          <div className="modal-rating-row">
            <span style={{ color: '#fbbf24', fontSize: '1.1rem' }}>
              {'★'.repeat(Math.floor(product.rating))}
              {product.rating % 1 !== 0 ? '☆' : ''}
            </span>
            <span>{product.rating} ({product.reviewsCount} reviews)</span>
          </div>

          <div className="modal-price">₹{product.price}</div>

          <p className="modal-description">{product.description}</p>

          {/* Color Option Selector */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <h4 className="selector-title">Color: {selectedColor}</h4>
              <div className="color-options">
                {product.colors.map((color) => {
                  // Generate inline background colors for display
                  let colorValue = '#ccc';
                  if (color === 'Beige') colorValue = '#e4d5b7';
                  if (color === 'Off-White') colorValue = '#faf5ef';
                  if (color === 'Black') colorValue = '#111';
                  if (color === 'Olive Drab') colorValue = '#4b5320';
                  if (color === 'Emerald') colorValue = '#04633f';
                  if (color === 'Champagne Gold') colorValue = '#f1e2be';
                  if (color === 'Midnight Black') colorValue = '#0c0d12';
                  if (color === 'Camel') colorValue = '#c19a6b';
                  if (color === 'Charcoal Grey') colorValue = '#36454f';
                  if (color === 'Lavender') colorValue = '#cda4de';
                  if (color === 'Cream White') colorValue = '#fffdd0';
                  if (color === 'Sage Green') colorValue = '#87a96b';
                  if (color === 'Tan') colorValue = '#d2b48c';
                  if (color === 'Cognac Brown') colorValue = '#9f522b';
                  if (color === 'Sleek Black') colorValue = '#18181c';

                  return (
                    <button
                      key={color}
                      className={`color-bubble ${selectedColor === color ? 'active' : ''}`}
                      style={{ backgroundColor: colorValue }}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Option Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <h4 className="selector-title">Select Size</h4>
              <div className="size-selector-row">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-select-option ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Technical Specs Table */}
          <div className="modal-details-table">
            <div className="modal-details-row">
              <span className="modal-details-label">Material</span>
              <span>{product.details.material}</span>
            </div>
            <div className="modal-details-row">
              <span className="modal-details-label">Care</span>
              <span>{product.details.care}</span>
            </div>
            <div className="modal-details-row">
              <span className="modal-details-label">Fit</span>
              <span>{product.details.fit}</span>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            className={`btn btn-primary ${isAdding ? 'success' : ''}`}
            onClick={handleAddToCart}
            style={{ marginTop: '10px', background: isAdding ? 'var(--success-gradient)' : 'var(--primary-gradient)' }}
          >
            {isAdding ? (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Added to Bag
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                Add to Bag
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
