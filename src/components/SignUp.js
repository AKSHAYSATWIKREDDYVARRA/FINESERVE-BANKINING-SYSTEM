// src/components/Signup.js
import React, { useState } from "react";
import "./Signup.css";

function Signup({ goBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("HELLO WELCOME TO FINSERVE BANKING SYSTEM");

  function handleSubmit(e) {
    e.preventDefault();
    const usersDB = JSON.parse(localStorage.getItem("usersDB") || "[]");

    if (!username || !password) {
      setMessage("Need to fill all fields");
      return;
    }

    if (usersDB.find(u => u.username === username)) {
      setMessage("Username already exists");
    } else {
      usersDB.push({ username, password });
      localStorage.setItem("usersDB", JSON.stringify(usersDB));
      setMessage("Signup successful! Go to login.");
      setUsername("");
      setPassword("");
    }
  }

  return (
    <div className="signup-form-container">
      <h2>Signup Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit">Signup</button>
      </form>
      <p>{message}</p>
      <button onClick={goBack}>Back</button>
    </div>
  );
}

export default Signup;
