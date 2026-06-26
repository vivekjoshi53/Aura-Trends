import React, { useState } from 'react';
import Header from './components/Header';
import FilterSidebar from './components/FilterSidebar';
import ProductGrid from './components/ProductGrid';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import SuccessStory from './components/SuccessStory';
import ContactForm from './components/ContactForm';
import { products } from './data/products';
import './App.css';

export default function App() {
  // Search & Filtering States
  const [searchVal, setSearchVal] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [priceRange, setPriceRange] = useState(15000);
  const [sortBy, setSortBy] = useState('featured');

  // Modal / Drawer States
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Cart & Promo States
  const [cartItems, setCartItems] = useState([]);
  const [discount, setDiscount] = useState(0);
  const [promoCode, setPromoCode] = useState('');

  // Scroll Helpers
  const scrollToCatalog = () => {
    const element = document.getElementById('shop-catalog');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToStory = () => {
    const element = document.getElementById('brand-story');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 1. Toggle size filter helper
  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  // 2. Clear filters helper
  const clearAllFilters = () => {
    setSearchVal('');
    setSelectedCategory('All');
    setSelectedSizes([]);
    setPriceRange(15000);
    setSortBy('featured');
  };

  // 3. Cart handlers
  const handleAddToCart = (product, size, color) => {
    setCartItems((prev) => {
      // Find matching item in cart
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color === color
      );

      if (existingIdx > -1) {
        const newItems = [...prev];
        newItems[existingIdx].quantity += 1;
        return newItems;
      } else {
        return [...prev, { product, quantity: 1, size, color }];
      }
    });
    setIsCartOpen(true);
  };

  // Add using defaults (first color/size)
  const handleQuickAdd = (product) => {
    const defaultSize = product.sizes[0] || 'One Size';
    const defaultColor = product.colors[0] || 'Default';
    handleAddToCart(product, defaultSize, defaultColor);
  };

  const handleUpdateQty = (index, newQty) => {
    if (newQty < 1) return;
    setCartItems((prev) => {
      const newItems = [...prev];
      newItems[index].quantity = newQty;
      return newItems;
    });
  };

  const handleRemoveItem = (index) => {
    setCartItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleCheckoutOpen = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = () => {
    setCartItems([]);
    setDiscount(0);
    setPromoCode('');
    setIsCheckoutOpen(false);
  };

  // 4. Filtering & Sorting Logic
  const filteredProducts = products
    .filter((prod) => {
      // Category check
      if (selectedCategory !== 'All' && prod.category !== selectedCategory) {
        return false;
      }
      // Price range check
      if (prod.price > priceRange) {
        return false;
      }
      // Sizes check (if filters set, product must contain at least one selected size)
      if (selectedSizes.length > 0) {
        const hasSize = prod.sizes.some((size) => selectedSizes.includes(size));
        if (!hasSize) return false;
      }
      // Search search query check (check name and category/badge/description)
      if (searchVal.trim() !== '') {
        const query = searchVal.toLowerCase();
        const matchesName = prod.name.toLowerCase().includes(query);
        const matchesDesc = prod.description.toLowerCase().includes(query);
        const matchesCat = prod.category.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // "featured" (default order)
    });

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="app">
      {/* Navigation Header */}
      <Header
        searchVal={searchVal}
        setSearchVal={setSearchVal}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="container">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <span className="hero-tagline">SUMMER CAPSULE COUTURE</span>
            <h1 className="hero-title">Curated Modern Apparel</h1>
            <p className="hero-subtitle">
              Minimalist luxury designed for effortless transition. Experience hand-spun Bhagalpuri linen, Chanderi silk, and hand-loomed Khadi tailor-made for conscious wardrobes.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={scrollToCatalog}>
                Shop Capsule
              </button>
              <button className="btn btn-secondary" onClick={scrollToStory}>
                Our Story
              </button>
            </div>
          </div>
          {/* Right Column: Hero Image */}
          <div className="hero-img-col">
            <img className="hero-img" src="/images/indian_fashion_hero.png" alt="Modern Indian Luxury Fashion Curation" />
          </div>
        </section>

        {/* Store Layout */}
        <section id="shop-catalog" className="shop-layout">
          {/* Sidebar */}
          <FilterSidebar
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedSizes={selectedSizes}
            toggleSize={toggleSize}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            maxProductPrice={15000}
            sortBy={sortBy}
            setSortBy={setSortBy}
            clearAllFilters={clearAllFilters}
          />

          {/* Grid Content */}
          <div className="catalog-content">
            <div className="catalog-header">
              <span>Showing <strong>{filteredProducts.length}</strong> products</span>
              {selectedCategory !== 'All' && <span>Category: <strong>{selectedCategory}</strong></span>}
            </div>

            <ProductGrid
              products={filteredProducts}
              onViewDetails={setSelectedProduct}
              onQuickAdd={handleQuickAdd}
              onResetFilters={clearAllFilters}
            />
          </div>
        </section>

        {/* Brand Success Story Section */}
        <div id="brand-story">
          <SuccessStory />
        </div>

        {/* Contact Details Section */}
        <ContactForm />
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '30px 0', textAlign: 'center', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Aura Trends Inc. All rights reserved. Designed for Modern Luxury.</p>
        </div>
      </footer>

      {/* Detail Modal Overlay */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckoutOpen}
        discount={discount}
        setDiscount={setDiscount}
        promoCode={promoCode}
        setPromoCode={setPromoCode}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        discount={discount}
        onOrderSuccess={handleOrderSuccess}
      />
    </div>
  );
}
