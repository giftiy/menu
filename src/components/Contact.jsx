import React, { useState } from "react";
import "./styles.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [charCount, setCharCount] = useState(0);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "message" && value.length > 500) return;
    setFormData({ ...formData, [name]: value });
    if (name === "message") setCharCount(value.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Backend hintaane, frontend-only success
    setSuccess(true);
    setFormData({ fullName: "", email: "", phone: "", subject: "", message: "" });
    setCharCount(0);
  };

  const closeModal = () => setSuccess(false);

  return (
    <div className="contact-page">
      {/* Navbar */}
      <header className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">Soreti Cafe</div>
          <nav className="navbar-links">
            <a href="/">Menu</a>
            <a href="#" className="active">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-container">
          <h1>Contact <span className="highlight">Us</span></h1>
          <p>We are here to assist you with any questions or reservations.</p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-form-card">
            <h3>Send us a Message</h3>
            <form onSubmit={handleSubmit}>
              <label>Full Name *</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Your full name" required />
              <label>Email *</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your.email@example.com" required />
              <label>Phone</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 123-4567" />
              <label>Subject *</label>
              <select name="subject" value={formData.subject} onChange={handleChange} required>
                <option value="">Select a subject</option>
                <option value="reservation">Make a Reservation</option>
                <option value="feedback">Feedback</option>
                <option value="private-event">Private Event Inquiry</option>
                <option value="other">Other</option>
              </select>
              <label>Message *</label>
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell us how we can help you..." required />
              <div className="char-count">{charCount}/500 characters</div>
              <button type="submit" className="pay-now-btn">Send Message</button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="contact-info">
            <div className="info-card">
              <h4>Restaurant Information</h4>
              <div className="info-item"><span>📍</span><div><p>Address</p><p>Ethiopia, Oromia, Bedele</p></div></div>
              <div className="info-item"><span>📞</span><div><p>Phone</p><p>+1 (555) 123-4567</p></div></div>
              <div className="info-item"><span>✉️</span><div><p>Email</p><p>seifmiko2019@gmail.com</p></div></div>
            </div>
            <div className="info-card">
              <h4>Connect With Us</h4>
              <div className="social-links">
                <a href="https://facebook.com" target="_blank" rel="noreferrer">F</a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer">T</a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer">I</a>
              </div>
            </div>
          </div>
        </div>

        {/* Success Modal */}
        {success && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for contacting us. We'll get back to you shortly.</p>
              <button className="back-btn" onClick={closeModal}>Close</button>
            </div>
          </div>
        )}
      </section>

    
    </div>
  );
};

export default Contact;
