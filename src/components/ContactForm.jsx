import React, { useState } from 'react';

export default function ContactForm() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loadingState, setLoadingState] = useState(0); // 0: Form, 1: Submitting, 2: Success

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!fields.name.trim()) newErrors.name = 'Please provide your name';
    if (!fields.email.trim() || !/\S+@\S+\.\S+/.test(fields.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!fields.message.trim() || fields.message.length < 10) {
      newErrors.message = 'Inquiry message must be at least 10 characters long';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoadingState(1); // Start loader
    setTimeout(() => {
      setLoadingState(2); // Success checkmark
      setTimeout(() => {
        // Reset
        setLoadingState(0);
        setFields({ name: '', email: '', message: '' });
      }, 3000);
    }, 1500);
  };

  return (
    <section id="contact-details" className="contact-section" style={{ marginTop: '80px', paddingBottom: '20px' }}>
      <div className="contact-grid">
        
        {/* Left Side: Contact Cards Info */}
        <div className="contact-info-panel">
          <span className="modal-category" style={{ fontSize: '0.78rem' }}>Get in Touch</span>
          <h2 className="story-title" style={{ marginBottom: '16px' }}>Curator Support & Showrooms</h2>
          <p className="story-p" style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
            Have a question regarding custom measurements, shipping speed, or order tracking? Contact our curators anytime.
          </p>

          <div className="contact-cards-container">
            {/* Email Card */}
            <div className="contact-card glass-panel">
              <div className="contact-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <h4 className="contact-card-title">Curator Support Email</h4>
                <a href="mailto:curator@auratrends.com" className="contact-card-link">curator@auratrends.com</a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="contact-card glass-panel">
              <div className="contact-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <h4 className="contact-card-title">Curator Hotlines</h4>
                <span className="contact-card-text">+91 (80) 555-AURA (555-2872)</span>
              </div>
            </div>

            {/* Address Card */}
            <div className="contact-card glass-panel">
              <div className="contact-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h4 className="contact-card-title">Flagship Showroom</h4>
                <span className="contact-card-text">Colaba Causeway, Colaba, Mumbai 400005</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form Panel */}
        <div className="contact-form-panel glass-panel">
          {loadingState === 0 && (
            <form onSubmit={handleSubmit}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '4px', fontFamily: 'var(--font-heading)' }}>Send Us a Message</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '20px' }}>Typically replies within 2-4 business hours.</p>

              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="Your Name"
                  value={fields.name}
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
                  placeholder="you@example.com"
                  value={fields.email}
                  onChange={handleInputChange}
                />
                {errors.email && <span style={{ color: 'var(--danger-color)', fontSize: '0.78rem' }}>{errors.email}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Inquiry Message</label>
                <textarea
                  name="message"
                  className="form-input"
                  placeholder="How can we assist you with sizing, materials, or custom tailoring?"
                  rows="4"
                  value={fields.message}
                  onChange={handleInputChange}
                  style={{ resize: 'none' }}
                />
                {errors.message && <span style={{ color: 'var(--danger-color)', fontSize: '0.78rem' }}>{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                Submit Inquiry
              </button>
            </form>
          )}

          {loadingState === 1 && (
            <div className="spinner-container" style={{ minHeight: '350px' }}>
              <div className="spinner"></div>
              <h3 style={{ fontFamily: 'var(--font-heading)' }}>Delivering Message...</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Connecting to curator servers</p>
            </div>
          )}

          {loadingState === 2 && (
            <div className="checkout-success-container" style={{ minHeight: '350px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div className="success-checkmark">
                <div className="check-icon">
                  <span className="icon-line line-tip"></span>
                  <span className="icon-line line-long"></span>
                  <div className="icon-circle"></div>
                </div>
              </div>
              <h2 className="checkout-success-title" style={{ fontSize: '1.5rem' }}>Message Delivered!</h2>
              <p className="checkout-success-desc" style={{ fontSize: '0.88rem' }}>
                Our curator team will review your inquiry and follow up shortly at the email provided.
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
