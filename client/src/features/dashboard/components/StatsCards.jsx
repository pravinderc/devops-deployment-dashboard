import React from "react";

const StatsCard = ({ title, value, unit, status }) => {
  // Logic to change color based on status (healthy, warning, critical)
  const statusColor = {
    healthy: "#2ecc71",
    warning: "#f1c40f",
    critical: "#e74c3c",
  };

  return (
    <div style={cardStyle}>
      <h4 style={{ color: "#bdc3c7", margin: "0 0 10px 0" }}>{title}</h4>
      <div style={{ display: "flex", alignItems: "baseline" }}>
        <h2 style={{ fontSize: "2rem", margin: 0 }}>{value}</h2>
        <span style={{ marginLeft: "5px", color: "#95a5a6" }}>{unit}</span>
      </div>
      <div
        style={{
          marginTop: "15px",
          height: "4px",
          width: "100%",
          backgroundColor: "#34495e",
        }}
      >
        <div
          style={{
            height: "100%",
            width: "70%", // This could be dynamic based on the value
            backgroundColor: statusColor[status] || "#3498db",
          }}
        />
      </div>
    </div>
  );
};

const cardStyle = {
  background: "linear-gradient(135deg, #2c3e50 0%, #1a252f 50%, #2c3e50 100%)",
  color: "white",
  padding: "20px",
  borderRadius: "8px",
  minWidth: "200px",
  flex: "1",
  margin: "10px",
  boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
};

export default StatsCard;
