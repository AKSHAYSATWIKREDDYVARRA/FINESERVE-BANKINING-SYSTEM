import React, { useState } from "react";
import "./ReferEarn.css";

function ReferEarn() {
  const [clicked, setClicked] = useState(false);
  const referCode = "FS-" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="refer-container">
      <h2>Refer & Earn</h2>
      <p>Invite your friends & family. Earn ₹200 per successful signup!</p>
      <div className="refer-box">
        <span className="refer-code">{referCode}</span>
        <button
          onClick={() => {
            navigator.clipboard.writeText(referCode);
            setClicked(true);
          }}
        >
          {clicked ? "Copied!" : "Copy Code"}
        </button>
      </div>
      <div className="refer-note">
        Share your code via WhatsApp, Email, or SMS.<br />
        <span>Valid for new customers only.</span>
      </div>
    </div>
  );
}

export default ReferEarn;
