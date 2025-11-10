// src/components/Login.js
import React, { useState } from "react";
import  "./Login.css";

function Login({ goBack, onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const usersDB = JSON.parse(localStorage.getItem("usersDB") || "[]");
    const user = usersDB.find(
      u => u.username === username && u.password === password
    );
    if (user) {
      setMessage("Login successful!");
      setUsername("");
      setPassword("");
       onLoginSuccess(username);
      // Add next steps for authenticated user here
    } else {
      setMessage("Invalid username or password");
    }
  }

  return (
    <div className="login-form-container">
      <h2>Login Form</h2>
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
        <button type="submit">Login</button>
      </form>
      <p>{message}</p>
      <button onClick={goBack}>Back</button>
    </div>
  );
}

export default Login;
