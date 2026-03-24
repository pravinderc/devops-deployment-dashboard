import React from "react";

const HealthReportModal = ({ data, onClose }) => {
  if (!data) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ margin: 0, color: "#38bdf8" }}>📊 System Briefing</h2>
          <button onClick={onClose} style={closeBtn}>
            ✕
          </button>
        </div>

        <div style={reportContent}>
          <p style={line}>
            <strong>Period:</strong> {data.period}
          </p>
          <p style={line}>
            <strong>System Status:</strong>
            <span
              style={{
                color: data.status === "HEALTHY" ? "#4ade80" : "#fb7185",
                marginLeft: "10px",
              }}
            >
              {data.status}
            </span>
          </p>
          <hr style={divider} />
          <div style={grid}>
            <div>
              <div style={label}>Total Deploys</div>
              <div style={value}>{data.totalDeployments}</div>
            </div>
            <div>
              <div style={label}>Success Rate</div>
              <div style={value}>{data.successRate}</div>
            </div>
            <div>
              <div style={label}>Failed</div>
              <div style={value}>{data.failedDeployments}</div>
            </div>
            <div>
              <div style={label}>Lead Operator</div>
              <div style={value}>{data.topOperator}</div>
            </div>
          </div>
        </div>

        <button onClick={() => window.print()} style={printBtn}>
          Export as PDF
        </button>
      </div>
    </div>
  );
};

// --- Styles ---
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.85)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};
const modalStyle = {
  backgroundColor: "#1e293b",
  padding: "30px",
  borderRadius: "20px",
  width: "450px",
  border: "1px solid rgba(56, 189, 248, 0.3)",
  boxShadow: "0 0 30px rgba(0,0,0,0.5)",
};
const reportContent = {
  backgroundColor: "#0f172a",
  padding: "20px",
  borderRadius: "12px",
  border: "1px solid rgba(255,255,255,0.05)",
  marginBottom: "20px",
};
const line = { color: "#cbd5e1", marginBottom: "10px" };
const divider = {
  border: "none",
  borderTop: "1px solid #334155",
  margin: "15px 0",
};
const grid = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" };
const label = {
  fontSize: "0.7rem",
  color: "#94a3b8",
  textTransform: "uppercase",
};
const value = { fontSize: "1.2rem", color: "#fff", fontWeight: "bold" };
const printBtn = {
  width: "100%",
  padding: "12px",
  backgroundColor: "#38bdf8",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer",
};
const closeBtn = {
  background: "none",
  border: "none",
  color: "#64748b",
  fontSize: "1.2rem",
  cursor: "pointer",
};

export default HealthReportModal;
