import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MenuGrid from "./components/MenuGrid";
import PaymentModal from "./components/PaymentModal";
import BankModal from "./components/BankModal";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import menuData from "./data/menuData";
import "./App.css";

function App() {
  const [menuItems] = useState(menuData);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredItems, setFilteredItems] = useState(menuData);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedBank, setSelectedBank] = useState(null);

  // Filter items based on category & search
  useEffect(() => {
    let items = [...menuItems];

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
  }, [menuItems, activeCategory, searchTerm]);

  return (
    <Router>
      <div className="app-container">
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <>
                {/* Hero receives activeCategory & setActiveCategory */}
                <Hero
                  activeCategory={activeCategory}
                  setActiveCategory={setActiveCategory}
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                />

                {/* Menu Grid displays filtered items */}
                <MenuGrid
                  menuItems={filteredItems}
                  setSelectedItem={setSelectedItem}
                />
              </>
            }
          />

          <Route path="/contact" element={<Contact />} />
        </Routes>

        {selectedItem && (
          <PaymentModal
            item={selectedItem}
            setSelectedItem={setSelectedItem}
            setSelectedBank={setSelectedBank}
          />
        )}
        {selectedBank && (
          <BankModal bank={selectedBank} setSelectedBank={setSelectedBank} />
        )}

        <Footer />
      </div>
    </Router>
  );
}

export default App;
