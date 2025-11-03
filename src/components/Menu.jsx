import React, { useState, useEffect } from "react";
import Hero from "./Hero";
import MenuGrid from "./MenuGrid";
import menuData from "./menuData";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredItems, setFilteredItems] = useState(menuData);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    let items = [...menuData];

    if (activeCategory !== "all") {
      items = items.filter(item => item.category === activeCategory);
    }

    if (searchTerm.trim() !== "") {
      items = items.filter(
        item =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredItems(items);
  }, [activeCategory, searchTerm]);

  return (
    <div>
      <Hero
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory} // ✅ pass setter here
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}       // ✅ pass search setter too
      />

      <MenuGrid
        menuItems={filteredItems}
        setSelectedItem={setSelectedItem}
      />

      {selectedItem && (
        <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>{selectedItem.name}</h2>
            <p>{selectedItem.description}</p>
            <span>{selectedItem.currency} {selectedItem.price}</span>
            <button onClick={() => setSelectedItem(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
