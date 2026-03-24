import React from "react";

const PipelineStatus = ({ currentStage }) => {
  const stages = ["Build", "Test", "Security Scan", "Deploy"];

  return (
    <div
      style={{
        backgroundColor: "#1e293b",
        padding: "20px",
        borderRadius: "16px",
        marginTop: "20px",
      }}
    >
      <h3
        style={{ color: "#94a3b8", fontSize: "0.8rem", marginBottom: "20px" }}
      >
        ACTIVE PIPELINE: <span style={{ color: "#38bdf8" }}>#B-2026</span>
      </h3>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        {stages.map((stage, index) => {
          const isCompleted = stages.indexOf(currentStage) > index;
          const isActive = currentStage === stage;

          return (
            <div
              key={stage}
              style={{ textAlign: "center", zIndex: 1, flex: 1 }}
            >
              <div
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  margin: "0 auto",
                  backgroundColor: isCompleted
                    ? "#4ade80"
                    : isActive
                      ? "#38bdf8"
                      : "#334155",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: isActive ? "0 0 15px #38bdf8" : "none",
                }}
              >
                {isCompleted ? "✓" : index + 1}
              </div>
              <div
                style={{
                  fontSize: "0.7rem",
                  marginTop: "8px",
                  color: isActive ? "#fff" : "#64748b",
                }}
              >
                {stage}
              </div>
            </div>
          );
        })}
        {/* Connector Line */}
        <div
          style={{
            position: "absolute",
            top: "15px",
            left: "10%",
            right: "10%",
            height: "2px",
            backgroundColor: "#334155",
            zIndex: 0,
          }}
        ></div>
      </div>
    </div>
  );
};

export default PipelineStatus;
