import React from "react";
import "./styles.css";

export default function PaymentModal({ item, setSelectedItem, setSelectedBank }) {
  const bankData = {
    chase: { name: "Commercial Bank", details: { "Account Name": "Soreti Hotel & Sheifmichael Ayana", "Account Number": "1000636635174", "SWIFT Code": "CBETETAA", "Bank Address": "Near Nekemte Post Office" } },
    telebirr: { name: "Tele Birr", details: { "Account Name": "Sheifmichael Ayana", "Account Number": "0917815109", Provider: "Tele Birr" } },
    awash: { name: "Awash Bank", details: { "Account Name": "Sheifmichael Ayana", "Account Number": "01304595749600", "SWIFT Code": "AWINETAA", "Bank Address": "Infront of New Generation College" } },
    cooperative: { name: "Cooperative Bank", details: { "Account Name": "Sheifmichael Ayana", "Account Number": "1000072112688", "SWIFT Code": "CBORETAA" } },
  };

  const handleBankClick = (bankType) => {
    setSelectedBank(bankData[bankType]);
    setSelectedItem(null);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedItem(null);
    document.body.style.overflow = "";
  };

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Payment Details</h2>
          <button className="close-btn" onClick={closeModal}>×</button>
        </div>
        <div className="modal-body">
          <div className="item-info">
            <h3>{item.name}</h3>
            <p className="item-price">{item.currency} {item.price}</p>
          </div>
          <h4>Choose Payment Method:</h4>
          <div className="bank-options">
            {Object.keys(bankData).map((key) => (
              <div key={key} className="bank-option" onClick={() => handleBankClick(key)}>
                <div className="bank-icon">🏦</div>
                <div>
                  <h5>{bankData[key].name}</h5>
                  <p className="bank-desc">{Object.values(bankData[key].details)[2] || "Online Banking Transfer"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
