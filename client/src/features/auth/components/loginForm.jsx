import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const LoginForm = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Pull the user you just created from SignupPage
    const storedUser = JSON.parse(
      localStorage.getItem("registered_user") || "null",
    );

    // 2. Logic Check
    let authenticatedUser = null;

    // Check A: Does it match the New Account?
    if (
      storedUser &&
      email === storedUser.email &&
      password === storedUser.password
    ) {
      authenticatedUser = {
        name: storedUser.username,
        email: storedUser.email,
        role: "New-Admin",
      };
    }
    // Check B: Does it match the \"Master\" Hardcoded Admin?
    else if (email === "admin@devops.com" && password === "admin123") {
      authenticatedUser = {
        name: "System Admin",
        email: "admin@devops.com",
        role: "Super-User",
      };
    }

    // 3. Final Action
    if (authenticatedUser) {
      localStorage.setItem("devops_user", JSON.stringify(authenticatedUser));
      onLogin(authenticatedUser);
      navigate("/dashboard");
    } else {
      alert("Login Failed! Check your email or password.");
    }
  };

  return (
    <div className="login-shadow">
      <div className="login-card">
        <form onSubmit={handleSubmit} className="login-form">
          <h2>DevOps Console</h2>
          <p>Enter your credentials to access monitoring</p>

          <div className="login-input-group">
            <label className="login-label">Email Address</label>
            <input
              type="email"
              className="login-input"
              placeholder="e.g. admin@devops.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-input-group">
            <label className="login-label">Password</label>
            <input
              type="password"
              className="login-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Sign In
          </button>

          <div className="login-footer">
            New to the platform?{" "}
            <Link to="/signup" className="login-link">
              Create an account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

// Styles

export default LoginForm;
