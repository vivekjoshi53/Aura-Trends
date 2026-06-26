import React, { useState } from 'react';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  discount,
  onOrderSuccess
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });
  const [errors, setErrors] = useState({});
  const [loadingStep, setLoadingStep] = useState(0); // 0: Form, 1: Validating, 2: Processing, 3: Success
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  // Calculation helpers
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmt = discount > 0 ? (subtotal * discount) / 100 : 0;
  const shipping = subtotal > 2500 ? 0 : 150;
  const total = subtotal - discountAmt + shipping;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }
    if (!formData.address.trim()) newErrors.address = 'Shipping address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.zip.trim() || isNaN(formData.zip) || formData.zip.trim().length !== 6) {
      newErrors.zip = 'Valid 6-digit PIN code is required';
    }
    
    // Simple Card Validation
    const cleanCard = formData.cardNumber.replace(/\s+/g, '');
    if (cleanCard.length < 15 || cleanCard.length > 16 || isNaN(cleanCard)) {
      newErrors.cardNumber = 'Card number must be 15-16 digits';
    }
    if (!formData.expiry.trim() || !/^\d{2}\/\d{2}$/.test(formData.expiry)) {
      newErrors.expiry = 'Use MM/YY format';
    }
    if (!formData.cvc.trim() || formData.cvc.length < 3 || formData.cvc.length > 4 || isNaN(formData.cvc)) {
      newErrors.cvc = 'CVC must be 3-4 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Generate random order number
    const randomOrder = 'AT' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(randomOrder);

    // Start loading steps
    setLoadingStep(1); // Validating order
    setTimeout(() => {
      setLoadingStep(2); // Processing payment
      setTimeout(() => {
        setLoadingStep(3); // Success Screen
      }, 1500);
    }, 1500);
  };

  const handleSuccessClose = () => {
    onOrderSuccess(); // Reset cart and close
    setLoadingStep(0);
    setFormData({
      name: '',
      email: '',
      address: '',
      city: '',
      zip: '',
      cardNumber: '',
      expiry: '',
      cvc: ''
    });
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target.className === 'modal-backdrop' && loadingStep !== 1 && loadingStep !== 2 && onClose()}>
      <div className="checkout-modal-content glass-panel" style={{ backgroundColor: 'var(--bg-surface)' }}>
        
        {/* Close button (only visible when not loading) */}
        {loadingStep === 0 && (
          <button
            className="btn btn-icon modal-close-btn"
            onClick={onClose}
            aria-label="Close checkout"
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
        )}

        {/* Phase 0: Form Screen */}
        {loadingStep === 0 && (
          <form onSubmit={handleSubmit}>
            <div className="checkout-header">
              <h2 className="checkout-title">Secured Checkout</h2>
              <p className="checkout-subtitle">Enter your details to complete your order of ₹{total.toFixed(2)}</p>
            </div>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-input"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleInputChange}
              />
              {errors.name && <span style={{ color: 'var(--danger-color)', fontSize: '0.78rem' }}>{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleInputChange}
              />
              {errors.email && <span style={{ color: 'var(--danger-color)', fontSize: '0.78rem' }}>{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Shipping Address</label>
              <input
                type="text"
                name="address"
                className="form-input"
                placeholder="123 Luxury Way"
                value={formData.address}
                onChange={handleInputChange}
              />
              {errors.address && <span style={{ color: 'var(--danger-color)', fontSize: '0.78rem' }}>{errors.address}</span>}
            </div>

             <div className="form-row">
              <div className="form-group">
                <label className="form-label">City</label>
                <input
                  type="text"
                  name="city"
                  className="form-input"
                  placeholder="Mumbai"
                  value={formData.city}
                  onChange={handleInputChange}
                />
                {errors.city && <span style={{ color: 'var(--danger-color)', fontSize: '0.78rem' }}>{errors.city}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">PIN Code</label>
                <input
                  type="text"
                  name="zip"
                  className="form-input"
                  placeholder="400001"
                  value={formData.zip}
                  onChange={handleInputChange}
                />
                {errors.zip && <span style={{ color: 'var(--danger-color)', fontSize: '0.78rem' }}>{errors.zip}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Card Number</label>
              <input
                type="text"
                name="cardNumber"
                className="form-input"
                placeholder="4111 2222 3333 4444"
                value={formData.cardNumber}
                onChange={handleInputChange}
              />
              {errors.cardNumber && <span style={{ color: 'var(--danger-color)', fontSize: '0.78rem' }}>{errors.cardNumber}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Expiry (MM/YY)</label>
                <input
                  type="text"
                  name="expiry"
                  className="form-input"
                  placeholder="12/28"
                  value={formData.expiry}
                  onChange={handleInputChange}
                />
                {errors.expiry && <span style={{ color: 'var(--danger-color)', fontSize: '0.78rem' }}>{errors.expiry}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">CVC</label>
                <input
                  type="password"
                  name="cvc"
                  className="form-input"
                  placeholder="123"
                  value={formData.cvc}
                  onChange={handleInputChange}
                />
                {errors.cvc && <span style={{ color: 'var(--danger-color)', fontSize: '0.78rem' }}>{errors.cvc}</span>}
              </div>
            </div>

            <div className="checkout-footer">
              <button type="submit" className="btn btn-primary checkout-btn">
                Pay ₹{total.toFixed(2)} Secured
              </button>
              <button type="button" className="btn btn-secondary checkout-cancel-btn" onClick={onClose}>
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Phase 1 & 2: Loading / Processing Screen */}
        {(loadingStep === 1 || loadingStep === 2) && (
          <div className="spinner-container">
            <div className="spinner"></div>
            <h3 style={{ fontFamily: 'var(--font-heading)' }}>
              {loadingStep === 1 ? 'Verifying transaction...' : 'Authorizing payment details...'}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Please do not close this modal or refresh the tab</p>
          </div>
        )}

        {/* Phase 3: Success Screen */}
        {loadingStep === 3 && (
          <div className="checkout-success-container">
            <div className="success-checkmark">
              <div className="check-icon">
                <span className="icon-line line-tip"></span>
                <span className="icon-line line-long"></span>
                <div className="icon-circle"></div>
              </div>
            </div>

            <h2 className="checkout-success-title">Order Confirmed!</h2>
            <p className="checkout-success-desc">
              Thank you for shopping at Aura Trends. Your order has been placed successfully.
            </p>

            <div className="order-summary-box">
              <div className="order-summary-title">Summary of Order</div>
              <div className="order-summary-row">
                <span>Order Reference:</span>
                <strong style={{ color: 'var(--primary-color)' }}>{orderNumber}</strong>
              </div>
              <div className="order-summary-row">
                <span>Total Items:</span>
                <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>
              <div className="order-summary-row">
                <span>Shipping Speed:</span>
                <span>Standard Delivery (3-5 days)</span>
              </div>
              <div className="order-summary-total">
                <span>Total Amount Charged:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button className="btn btn-primary" onClick={handleSuccessClose} style={{ width: '100%' }}>
              Continue Shopping
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
