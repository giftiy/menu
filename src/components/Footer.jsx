import React from "react";
import "./styles.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h3>Contact</h3>
          <p>Ethipa, Oromia, Nekemtes</p>
          <p>+2519000000</p>
          <p>Seifmiko2019@gmail.com</p>
        </div>
        <div>
          <h3>Opening Hours</h3>
          <p>Mon-Thu: 7AM - 10PM</p>
          <p>Fri-Sat: 7AM - 11PM</p>
          <p>Sun: 8AM - 9PM</p>
        </div>
        <div>
          <h3>Follow Us</h3>
          <p>Facebook | Instagram | Twitter | YouTube</p>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; 2025 Soreti Cafe. All rights reserved.
      </div>
    </footer>
  );
}
