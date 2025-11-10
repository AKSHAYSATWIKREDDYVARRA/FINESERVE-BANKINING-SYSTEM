import React from "react";
import "./Passbook.css";
function Passbook({ username }) {
  return (
    <div className="passbook-outer">
      <div className="passbook-profile">
        <div className="passbook-logo">
          <span className="profile-icon">🏦</span>
          <div className="profile-info">
            <div className="profile-title">{username.toUpperCase()}</div>
            <div className="profile-acc">SBIN001234567890</div>
            <div className="profile-branch">HITEC CITY, HYDERABAD</div>
          </div>
        </div>
      </div>
      <div className="passbook-card">
        <div className="passbook-header-row">
          <span>Date</span>
          <span>Type</span>
          <span>Amount</span>
          <span>Balance</span>
        </div>
        <div className="passbook-table-row">
          <span>10/11/2025</span>
          <span>Deposit</span>
          <span>₹2,000</span>
          <span>₹23,000</span>
        </div>
        <div className="passbook-table-row">
          <span>09/11/2025</span>
          <span>Withdrawal</span>
          <span>₹700</span>
          <span>₹21,000</span>
        </div>
        <div className="passbook-table-row">
          <span>08/11/2025</span>
          <span>Transfer</span>
          <span>₹1,500</span>
          <span>₹21,700</span>
        </div>
      </div>
    </div>
  );
}
export default Passbook;
