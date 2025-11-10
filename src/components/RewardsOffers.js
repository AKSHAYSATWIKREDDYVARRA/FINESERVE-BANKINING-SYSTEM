import React from "react";
import "./RewardsOffers.css";

function RewardsOffers() {
  return (
    <div className="rewards-container">
      <h2>Rewards & Offers</h2>
      <div className="offer-list">
        <div className="offer-card">
          <div className="offer-title">Welcome Cashback</div>
          <p>Get ₹500 cashback on your first transaction above ₹5,000. T&C apply.</p>
        </div>
        <div className="offer-card">
          <div className="offer-title">Shopping Partner</div>
          <p>Flat 10% off on Amazon spends using Finserve Debit Card.</p>
        </div>
        <div className="offer-card">
          <div className="offer-title">Gold Tier User</div>
          <p>Earn 2x reward points for all spends above ₹20,000/month.</p>
        </div>
        <div className="offer-card">
          <div className="offer-title">Festive Sale</div>
          <p>Special festive offers unlocked in rewards section!</p>
        </div>
      </div>
    </div>
  );
}
export default RewardsOffers;
