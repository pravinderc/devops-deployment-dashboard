import React from "react";
import { useNavigate, NavLink } from "react-router-dom";

const MainLayout = ({ children, user }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("devops_user");
    window.location.href = "/login";
  };

  const navItemStyle = ({ isActive }) => ({
    padding: "12px 15px",
    cursor: "pointer",
    backgroundColor: isActive ? "#34495e" : "transparent",
    borderLeft: isActive ? "4px solid #3498db" : "4px solid transparent",
    color: "white",
    textDecoration: "none",
    display: "block",
    borderBottom: "1px solid #34495e",
    transition: "0.3s",
    ":hover": { backgroundColor: "#34495e" },
  });

  return (
    <div style={layoutContainer}>
      {/* Sidebar */}
      <aside style={sidebarStyle}>
        {/* TOP SECTION: Logo and Nav Links */}
        <div style={topSection}>
          <div style={logoStyle}>DevOps Console</div>
          <nav style={navStyle}>
            <NavLink to="/dashboard" style={navItemStyle}>
              📊 Dashboard
            </NavLink>
            <NavLink to="/containers" style={navItemStyle}>
              📦 Containers
            </NavLink>
            <NavLink to="/logs" style={navItemStyle}>
              📜 Live Logs
            </NavLink>
            <NavLink to="/alerts" style={navItemStyle}>
              ⚠️ Alerts
            </NavLink>
            <NavLink to="/history" style={navItemStyle}>
              📜 History
            </NavLink>
          </nav>
        </div>

        {/* BOTTOM SECTION: Logout Button */}
        <div style={bottomSection}>
          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={mainContentStyle}>
        <header style={headerStyle}>
          <span>
            System Status: <strong style={{ color: "#2ecc71" }}>Online</strong>
          </span>
          <span>
            Logged in as: <strong>{user?.name}</strong>
          </span>
        </header>
        {children}
      </main>
    </div>
  );
};

// Styles
const layoutContainer = {
  display: "flex",
  height: "100vh",
  width: "100vw",
  backgroundColor: "#0f172a",
};
const sidebarContainer = {
  width: "260px",
  height: "100vh",
  backgroundColor: "#1e293b",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  padding: "20px 0",
  borderRight: "1px solid rgba(255,255,255,0.05)",
  zIndex: 10,
};

const topSection = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const bottomSection = {
  padding: "0 20px",
  marginBottom: "10px",
};

const sidebarStyle = sidebarContainer;
const logoStyle = {
  padding: "30px 20px",
  margin: 0,
  fontSize: "1.5rem",
  fontWeight: "bold",
  color: "#38bdf8",
  letterSpacing: "1px",
  textTransform: "uppercase",
  borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
  marginBottom: "20px",
};
const navStyle = { flex: 1 };
const mainContentStyle = {
  flex: 1,
  height: "100vh",
  overflowY: "auto",
  overflowX: "hidden",
  padding: "20px",
};
const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "20px 40px",
  width: "100%",
  boxSizing: "border-box",
  backgroundColor: "#1e293b",
  color: "white",
  alignItems: "center",
  boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
};
const logoutBtn = {
  padding: "10px",
  backgroundColor: "#e74c3c",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

export default MainLayout;
