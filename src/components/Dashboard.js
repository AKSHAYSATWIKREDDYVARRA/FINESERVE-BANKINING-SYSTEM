// src/components/Dashboard.js
import React from "react";
import "./Dashboard.css";
import finserveImage from "../finserve_watermark.svg";

function Dashboard({ username, onLogout, setPage }) {
  return (
    <div>
      <nav className="navbar">
        <div className="nav-logo">Finserve</div>
        <div className="nav-links">
          <button onClick={() => setPage('dashboard')}>Dashboard</button>
          <button onClick={() => setPage('loan')}>Loan</button>
          <button onClick={() => setPage('passbook')}>Passbook</button>
          <button onClick={() => setPage('about')}>About Bank</button>
          <button onClick={() => setPage('money')}>Money Manager</button>
          <button onClick={() => setPage('rewards')}>Rewards & Offers</button>
          <button onClick={() => setPage('refer')}>Refer & Earn</button>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </nav>
      <div className="main-content watermark-center">
        <img src={finserveImage} alt="Finserve Watermark" className="dashboard-watermark" />
        <button className="balance-btn">Your balance is: $23,000</button>
      </div>
    </div>
  );
}

export default Dashboard;
