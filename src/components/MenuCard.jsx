import React from "react";
import "./styles.css";

export default function MenuCard({ item, setSelectedItem }) {
  const { name, description, price, currency, image, is_vegetarian } = item;

  return (
    <div className="menu-card">
      <div className="menu-image-container">
        <img src={image} alt={name} className="menu-image" />
      </div>
      <div className="menu-info">
        <h3 className="menu-name">{name}</h3>
        <p className="menu-description">{description}</p>
        <div className="menu-footer">
          <span className="menu-price">{currency} {price}</span>
          {is_vegetarian && <span className="vegetarian">🌿</span>}
        </div>
        <button className="menu-button" onClick={() => setSelectedItem(item)}>
          Pay Now
        </button>
      </div>
    </div>
  );
}
