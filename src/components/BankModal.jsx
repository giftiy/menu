import React from "react";
import "./styles.css";

export default function BankModal({ bank, setSelectedBank }) {
  const closeModal = () => {
    setSelectedBank(null);
    document.body.style.overflow = "";
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert("Copied to clipboard!");
    });
  };

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{bank.name} Details</h2>
          <button className="close-btn" onClick={closeModal}>×</button>
        </div>
        <div className="modal-body bank-details">
          {Object.entries(bank.details).map(([key, value]) => (
            <div key={key} className="bank-detail">
              <div>
                <p className="bank-detail-key">{key}</p>
                <p className="bank-detail-value">{value}</p>
              </div>
              <button className="copy-btn" onClick={() => copyToClipboard(value)}>Copy</button>
            </div>
          ))}
        </div>
        <div className="modal-footer">
          <button className="back-btn" onClick={() => setSelectedBank(null)}>← Back to Payment Methods</button>
        </div>
      </div>
    </div>
  );
}
