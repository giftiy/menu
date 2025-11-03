import React from "react";
import "./styles.css";

export default function MenuGrid({ menuItems, setSelectedItem }) {
  return (
    <section className="menu-grid">
      <div className="menu-container">
        {menuItems.length === 0 ? (
          <p className="menu-empty">No menu items found.</p>
        ) : (
          menuItems.map((item) => {
            const veg = item.is_vegetarian === 1 || item.is_vegetarian === true;
            return (
              <div key={item.id} className="menu-card">
                <div className="menu-image-wrapper">
                  <img
                    src={item.image || "https://via.placeholder.com/400x300?text=No+Image"}
                    alt={item.name}
                    className="menu-image"
                  />
                </div>
                <div className="menu-card-content">
                  <h3 className="menu-name">{item.name}</h3>
                  <p className="menu-desc">{item.description}</p>
                  <div className="menu-footer">
                    <span className="menu-price">{item.currency} {item.price}</span>
                    {veg && <span className="veg-icon">🌿</span>}
                  </div>
                  <button
                    className="pay-now-btn"
                    onClick={() => setSelectedItem(item)}
                  >
                    Pay Now
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
