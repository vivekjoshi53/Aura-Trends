import React, { useState } from 'react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  discount,
  setDiscount,
  promoCode,
  setPromoCode
}) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoAppliedCode, setPromoAppliedCode] = useState(promoCode);

  if (!isOpen) return null;

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmt = discount > 0 ? (subtotal * discount) / 100 : 0;
  const shipping = subtotal > 2500 || subtotal === 0 ? 0 : 150;
  const total = subtotal - discountAmt + shipping;

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'AURA10') {
      setDiscount(10);
      setPromoCode('AURA10');
      setPromoAppliedCode('AURA10');
      setPromoError('');
    } else {
      setPromoError('Invalid coupon code. Try AURA10.');
    }
  };

  const handleRemovePromo = () => {
    setDiscount(0);
    setPromoCode('');
    setPromoAppliedCode('');
    setPromoInput('');
    setPromoError('');
  };

  const handleBackdropClick = (e) => {
    if (e.target.className === 'cart-drawer-overlay') {
      onClose();
    }
  };

  return (
    <div className="cart-drawer-overlay" onClick={handleBackdropClick}>
      <div className="cart-drawer">
        {/* Drawer Header */}
        <div className="cart-header">
          <h3 className="cart-title">Your Bag ({cartItems.length})</h3>
          <button
            className="cart-close-btn"
            onClick={onClose}
            aria-label="Close cart drawer"
          >
            <svg
              width="24"
              height="24"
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
        </div>

        {/* Drawer Body: Items list */}
        <div className="cart-items-list">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <svg
                className="cart-empty-icon"
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <p>Your shopping bag is currently empty.</p>
              <button className="btn btn-primary" onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div key={`${item.product.id}-${item.size}-${item.color}-${idx}`} className="cart-item">
                <img
                  className="cart-item-image"
                  src={item.product.image}
                  alt={item.product.name}
                />
                <div className="cart-item-details">
                  <span className="cart-item-name">{item.product.name}</span>
                  <span className="cart-item-options">
                    Size: {item.size} | Color: {item.color}
                  </span>
                  <div className="cart-item-qty-row">
                    <button
                      className="qty-btn"
                      onClick={() => onUpdateQty(idx, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      &minus;
                    </button>
                    <span className="qty-val">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => onUpdateQty(idx, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      &#43;
                    </button>
                  </div>
                </div>

                <div className="cart-item-price-col">
                  <span className="cart-item-price">
                    ₹{item.product.price * item.quantity}
                  </span>
                  <button
                    className="cart-item-remove"
                    onClick={() => onRemoveItem(idx)}
                    aria-label="Remove item"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer: Totals and checkout */}
        {cartItems.length > 0 && (
          <div className="cart-footer glass-panel">
            {/* Promo Code Fields */}
            <div className="promo-container">
              <input
                type="text"
                className="form-input"
                placeholder="Enter promo code"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                disabled={!!promoAppliedCode}
                style={{ padding: '8px 12px', fontSize: '0.85rem' }}
              />
              {promoAppliedCode ? (
                <button
                  className="btn btn-secondary"
                  onClick={handleRemovePromo}
                  style={{ padding: '8px 14px', fontSize: '0.85rem' }}
                >
                  Remove
                </button>
              ) : (
                <button
                  className="btn btn-primary"
                  onClick={handleApplyPromo}
                  style={{ padding: '8px 14px', fontSize: '0.85rem' }}
                >
                  Apply
                </button>
              )}
            </div>
            {promoAppliedCode && (
              <p className="promo-status success">
                Code <strong>{promoAppliedCode}</strong> applied successfully! (10% Off)
              </p>
            )}
            {promoError && <p className="promo-status error">{promoError}</p>}

             {/* Calculations Summary */}
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              {discountAmt > 0 && (
                <div className="summary-row discount">
                  <span>Promo Discount (10%)</span>
                  <span>&minus;₹{discountAmt.toFixed(2)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}</span>
              </div>
              {shipping > 0 && (
                <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', textAlign: 'right', marginTop: '-8px' }}>
                  Spend ₹{(2500 - subtotal).toFixed(2)} more for free shipping
                </p>
              )}
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            {/* Action buttons */}
            <button className="btn btn-primary" onClick={onCheckout} style={{ width: '100%' }}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
