import React from "react";
import { useNavigate, Link } from "react-router-dom";
import SignupForm from "../signupForm.jsx";

const SignupPage = () => {
  const navigate = useNavigate();

  const handleSignup = (data) => {
    const newUser = {
      username: data.username,
      email: data.email,
      password: data.password,
      role: "DevOps-Admin",
    };

    localStorage.setItem("registered_user", JSON.stringify(newUser));

    alert("Registration Successful! Use your email/password to login.");

    navigate("/login");
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <SignupForm onSignup={handleSignup} />
        <p style={{ marginTop: "15px", textAlign: "center" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#3498db" }}>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

const pageStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  backgroundColor: "#f4f7f6",
};

const cardStyle = {
  backgroundColor: "white",
  padding: "40px",
  borderRadius: "8px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  width: "400px",
};

export default SignupPage;
