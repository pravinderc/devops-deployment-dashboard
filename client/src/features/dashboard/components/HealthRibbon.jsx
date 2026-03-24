import React from "react";

const HealthRibbon = ({ history }) => {
  // history = [true, true, false, false, true] (true = success, false = failure)
  return (
    <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
      <span
        style={{
          fontSize: "0.75rem",
          color: "#94a3b8",
          fontWeight: "bold",
          marginRight: "8px",
        }}
      >
        DEPLOY HISTORY:
      </span>
      {history.map((status, i) => (
        <div
          key={i}
          style={{
            width: "12px",
            height: "24px",
            borderRadius: "3px",
            backgroundColor: status ? "#4ade80" : "#fb7185",
            boxShadow: status
              ? "0 0 8px rgba(74, 222, 128, 0.4)"
              : "0 0 8px rgba(251, 113, 133, 0.4)",
            transition: "transform 0.2s",
          }}
          title={status ? "Success" : "Failure"}
        />
      ))}
    </div>
  );
};

export default HealthRibbon;
