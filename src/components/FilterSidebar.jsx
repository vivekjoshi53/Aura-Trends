import React from 'react';

const CATEGORIES = ["All", "Tops", "Bottoms", "Dresses", "Outerwear", "Accessories"];
const SIZES = ["XS", "S", "M", "L", "XL"];

export default function FilterSidebar({
  selectedCategory,
  setSelectedCategory,
  selectedSizes,
  toggleSize,
  priceRange,
  setPriceRange,
  maxProductPrice = 400,
  sortBy,
  setSortBy,
  clearAllFilters
}) {
  return (
    <aside className="sidebar glass-panel">
      {/* Category Filter */}
      <div className="filter-section">
        <h3 className="filter-section-title">Categories</h3>
        <div className="category-list">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div className="filter-section">
        <h3 className="filter-section-title">Filter by Size</h3>
        <div className="sizes-grid">
          {SIZES.map((size) => {
            const isActive = selectedSizes.includes(size);
            return (
              <button
                key={size}
                className={`size-btn ${isActive ? 'active' : ''}`}
                onClick={() => toggleSize(size)}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Filter */}
      <div className="filter-section">
        <h3 className="filter-section-title">Max Price</h3>
        <div className="price-range-container">
          <input
            type="range"
            className="price-slider"
            min="0"
            max={maxProductPrice}
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
          />
          <div className="price-values">
            <span>₹0</span>
            <span>Selected: <strong>₹{priceRange}</strong></span>
            <span>₹{maxProductPrice}</span>
          </div>
        </div>
      </div>

      {/* Sort Filter */}
      <div className="filter-section">
        <h3 className="filter-section-title">Sort By</h3>
        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Clear Button */}
      <button
        className="btn btn-secondary clear-filters-btn"
        onClick={clearAllFilters}
      >
        Clear All Filters
      </button>
    </aside>
  );
}
