// src/App.js
import React, { useState } from "react";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import LoanApplication from "./components/LoanApplication";
import Passbook from "./components/Passbook";
import AboutBank from "./components/AboutBank";
import MoneyManager from "./components/MoneyManager";
import RewardsOffers from "./components/RewardsOffers";
import ReferEarn from "./components/ReferEarn";
import finserveLogo from "./my.svg";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [loggedInUser, setLoggedInUser] = useState("");

  // Navigation handlers
  const goBack = () => setPage("home");
  const handleLoginSuccess = (username) => {
    setLoggedInUser(username);
    setPage("dashboard");
  };
  const handleLogout = () => {
    setLoggedInUser("");
    setPage("home");
  };

  return (
    <div className="app-container">
      {page === "home" && (
        <>
          <img
            src={finserveLogo}
            className="finserve-logo"
            alt="Finserve Dashboard"
          />
          <div className="button-container">
            <button className="home-btn signup" onClick={() => setPage("signup")}>
              Signup
            </button>
            <button className="home-btn login" onClick={() => setPage("login")}>
              Login
            </button>
          </div>
        </>
      )}
      {page === "signup" && (
        <SignUp goBack={goBack} />
      )}
      {page === "login" && (
        <Login goBack={goBack} onLoginSuccess={handleLoginSuccess} />
      )}
      {page === "dashboard" && (
        <Dashboard
          username={loggedInUser}
          onLogout={handleLogout}
          setPage={setPage}
        />
      )}
      {page === "loan" && (
        <LoanApplication />
      )}
      {page === "passbook" && (
        <Passbook username={loggedInUser} />
      )}
      {page === "about" && (
        <AboutBank />
      )}
      {page === "money" && (
        <MoneyManager />
      )}
      {page === "rewards" && (
        <RewardsOffers />
      )}
      {page === "refer" && (
        <ReferEarn />
      )}
    </div>
  );
}
export default App;
