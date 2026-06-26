import React from 'react';

export default function SuccessStory() {
  return (
    <section className="success-story-section glass-panel" style={{ marginTop: '80px', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
      <div className="story-grid">
        {/* Story Text Column */}
        <div className="story-text-col">
          <span className="modal-category" style={{ fontSize: '0.78rem' }}>Our Heritage</span>
          <h2 className="story-title">The Aura Trends Journey</h2>
          <p className="story-p">
            Founded in 2022 in Colaba, Mumbai, Aura Trends began with a singular mission: to challenge the culture of fast fashion in India. We set out to create a capsule ecosystem where modern minimalism meets ancient Indian heritage. Every item we design is crafted using sustainable materials like hand-spun Bhagalpuri linen, organic hand-woven Khadi, and certified Himachali wool.
          </p>
          <p className="story-p">
            By partnering directly with handloom weaver cooperatives in Chanderi, Ajrakh block-print artisans in Gujarat, and Jodhpuri leather craftsmen, we bypass traditional luxury retail markups and support rural artisan heritage. Today, we deliver conscious, handcrafted wardrobes to over 50,000 fashion curators across India and abroad.
          </p>
          
          {/* Brand highlights cards */}
          <div className="story-stats-grid">
            <div className="story-stat-card">
              <span className="stat-num">100%</span>
              <span className="stat-label">Organic Fabrics</span>
            </div>
            <div className="story-stat-card">
              <span className="stat-num">50K+</span>
              <span className="stat-label">Happy Curations</span>
            </div>
            <div className="story-stat-card">
              <span className="stat-num">4.9★</span>
              <span className="stat-label">Customer Rating</span>
            </div>
          </div>
        </div>

        {/* Visual Showcase Column */}
        <div className="story-visual-col" style={{ backgroundImage: "url('/images/wool_trench_coat.png')" }}>
          <div className="visual-overlay">
            <div className="visual-badge glass-panel">
              <h4 style={{ color: 'var(--primary-color)', fontSize: '1.25rem', fontFamily: 'var(--font-heading)' }}>Sustainably Crafted</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Hand-cut tailoring built to last seasons, not trends.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
