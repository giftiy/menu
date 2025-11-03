import React from "react";
import "./styles.css";

export default function Hero({
  activeCategory,
  setActiveCategory,
  searchTerm,
  setSearchTerm
}) {
  const categories = ["all", "breakfast", "lunch", "dinner", "drinks", "desserts"];

  return (
    <section className="hero">
      <div className="hero-container">
        {/* Welcome Text */}
        <h1 className="hero-title">
          Welcome to <span className="highlight">Soreti Cafe</span>
        </h1>
        <p className="hero-subtitle">Discover our delicious menu and enjoy your meal!</p>

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search for delicious dishes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        {/* Category Filter Buttons */}
        <div className="filter-buttons">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
