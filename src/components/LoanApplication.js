import React, { useState } from "react";
import "./LoanApplication.css";

function LoanApplication() {
  const [status, setStatus] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    setStatus("Loan Application Submitted!");
  }
  return (
    <div className="loan-app-outer">
      <div className="loan-app-card">
        <h2>Loan Application</h2>
        <form onSubmit={handleSubmit} className="loan-form-grid">
          <label>
            Loan For
            <select required>
              <option value="">Select</option>
              <option value="home">Home</option>
              <option value="education">Education</option>
              <option value="vehicle">Vehicle</option>
              <option value="business">Business</option>
            </select>
          </label>
          <label>
            Amount
            <input type="number" placeholder="Loan Amount" required min="10000" />
          </label>
          <label>
            Tenure (months)
            <input type="number" placeholder="Months" min="6" max="240" required />
          </label>
          <label>
            Profession
            <input type="text" placeholder="Your Profession" required />
          </label>
          <label>
            Phone Number
            <input type="tel" placeholder="Phone Number" required />
          </label>
          <label>
            Address
            <input type="text" placeholder="Full Address" required />
          </label>
          <label>
            Pincode
            <input type="text" placeholder="Pincode" required maxLength={6} />
          </label>
          <label>
            Reason
            <textarea placeholder="Why do you need this loan?" rows={3} required />
          </label>
          <button type="submit">Submit Application</button>
        </form>
        {status && <div className="loan-status">{status}</div>}
      </div>
    </div>
  );
}
export default LoanApplication;
