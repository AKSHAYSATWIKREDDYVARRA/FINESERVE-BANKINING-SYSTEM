import React, { useState } from "react";
import "./MoneyManager.css";

function MoneyManager() {
  const [income, setIncome] = useState("");
  const [expenses, setExpenses] = useState("");
  const [goal, setGoal] = useState("");
  const [show, setShow] = useState(false);

  const savings = Number(income) - Number(expenses);

  function handleSubmit(e) {
    e.preventDefault();
    setShow(true);
  }

  return (
    <div className="money-manager-container">
      <h2>Money Manager</h2>
      <p className="subtitle">Set your budget and track savings monthly!</p>
      <form className="mm-form" onSubmit={handleSubmit}>
        <input type="number" placeholder="Total Income (₹)" value={income}
          onChange={e => setIncome(e.target.value)} required />
        <input type="number" placeholder="Total Expenses (₹)" value={expenses}
          onChange={e => setExpenses(e.target.value)} required />
        <input type="number" placeholder="Monthly Saving Goal (₹)" value={goal}
          onChange={e => setGoal(e.target.value)} required />
        <button type="submit">Track</button>
      </form>
      {show && (
        <div className="mm-results">
          <div className="mm-result-card">
            <div>Saved: <span className="mm-num">₹{savings}</span></div>
            <div>
              {savings >= Number(goal)
                ? <span className="mm-success">Goal Achieved 🎉</span>
                : <span className="mm-fail">Shortfall: ₹{goal - savings}</span>
              }
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MoneyManager;
