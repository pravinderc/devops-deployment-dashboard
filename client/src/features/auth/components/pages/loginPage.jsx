import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [init, setInit] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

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

  const particlesOptions = {
    background: { color: { value: "transparent" } },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: { enable: true, mode: "grab" },
      },
      modes: {
        grab: { distance: 140, links: { opacity: 0.5 } },
      },
    },
    particles: {
      color: { value: "#38bdf8" },
      links: {
        color: "#38bdf8",
        distance: 150,
        enable: true,
        opacity: 0.2,
        width: 1,
      },
      move: {
        enable: true,
        speed: 1,
        direction: "none",
        outModes: { default: "out" },
      },
      number: { value: 80, density: { enable: true, area: 800 } },
      opacity: { value: 0.3 },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 3 } },
    },
    detectRetina: true,
  };

  const loginContainer = {
    minHeight: "100vh",
    width: "100vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "radial-gradient(circle at center, #1e293b 0%, #0f172a 100%)",
    position: "relative",
    overflow: "hidden",
  };

  const gridOverlay = {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundImage:
      "radial-gradient(rgba(56, 189, 248, 0.05) 1px, transparent 1px)",
    backgroundSize: "30px 30px",
    pointerEvents: "none",
  };

  const orbStyle = {
    position: "absolute",
    width: "400px",
    height: "400px",
    backgroundColor: "rgba(56, 189, 248, 0.15)",
    filter: "blur(80px)",
    borderRadius: "50%",
    top: "-100px",
    right: "-100px",
  };

  const orbStyle2 = {
    position: "absolute",
    width: "300px",
    height: "300px",
    backgroundColor: "rgba(34, 197, 94, 0.1)",
    filter: "blur(60px)",
    borderRadius: "50%",
    bottom: "-50px",
    left: "-50px",
  };

  const particlesStyle = {
    position: "absolute",
    zIndex: 0,
  };

  const cardStyle = {
    width: "400px",
    padding: "40px",
    backgroundColor: "rgba(30, 41, 59, 0.7)",
    backdropFilter: "blur(12px)",
    borderRadius: "24px",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
    textAlign: "center",
    zIndex: 1,
    position: "relative",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #334155",
    backgroundColor: "#0f172a",
    color: "white",
    fontSize: "1rem",
    outline: "none",
    boxSizing: "border-box",
  };

  const loginBtnStyle = {
    width: "100%",
    padding: "14px",
    marginTop: "20px",
    backgroundColor: "transparent",
    color: "#38bdf8",
    border: "2px solid #38bdf8",
    borderRadius: "12px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s all",
    boxShadow: "0 0 10px rgba(56, 189, 248, 0.2)",
    textTransform: "uppercase",
    letterSpacing: "2px",
  };

  const loginBtnHoverStyle = {
    ...loginBtnStyle,
    backgroundColor: "#38bdf8",
    color: "#0f172a",
    boxShadow: "0 0 20px #38bdf8",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    color: "white",
    fontSize: "14px",
    textAlign: "left",
  };

  return (
    <div style={loginContainer}>
      <div style={gridOverlay} />
      <div style={orbStyle} />
      <div style={orbStyle2} />
      {init && (
        <Particles
          id="tsparticles"
          options={particlesOptions}
          style={particlesStyle}
        />
      )}
      <div style={cardStyle}>
        <h2
          style={{
            color: "#38bdf8",
            fontSize: "2.5rem",
            fontWeight: 800,
            textTransform: "uppercase",
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          DEVOPS CONSOLE
        </h2>
        <p style={{ color: "#94a3b8", marginBottom: "30px" }}>
          Secure Deployment Access
        </p>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "24px" }}>
            <label style={labelStyle}>Email Address</label>
            <input
              type="email"
              style={inputStyle}
              placeholder="e.g. admin@devops.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div style={{ marginBottom: "24px" }}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              style={inputStyle}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            style={loginBtnStyle}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#38bdf8";
              e.target.style.color = "#0f172a";
              e.target.style.boxShadow = "0 0 20px #38bdf8";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "#38bdf8";
              e.target.style.boxShadow = "0 0 10px rgba(56, 189, 248, 0.2)";
            }}
          >
            Sign In
          </button>
          <div
            style={{ marginTop: "24px", fontSize: "14px", color: "#94a3b8" }}
          >
            New to the platform?{" "}
            <Link
              to="/signup"
              style={{
                color: "#a8e6cf",
                textDecoration: "none",
                fontWeight: "500",
              }}
            >
              Create an account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
