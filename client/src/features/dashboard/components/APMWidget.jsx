import React from "react";

const APMWidget = ({ latency, rpm }) => {
  return (
    <div
      style={{
        backgroundColor: "#1e293b",
        padding: "20px",
        borderRadius: "16px",
        border: "1px solid rgba(255,255,255,0.05)",
        flex: 1,
      }}
    >
      <h3
        style={{ color: "#94a3b8", fontSize: "0.8rem", margin: "0 0 15px 0" }}
      >
        API PERFORMANCE
      </h3>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <div
            style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#38bdf8" }}
          >
            {latency}ms
          </div>
          <div style={{ fontSize: "0.7rem", color: "#64748b" }}>
            AVG LATENCY
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div
            style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#4ade80" }}
          >
            {rpm}
          </div>
          <div style={{ fontSize: "0.7rem", color: "#64748b" }}>REQ / MIN</div>
        </div>
      </div>
    </div>
  );
};

export default APMWidget;
