import React from "react";

const StatusPulse = ({ status }) => {
  const colors = {
    running: "#4ade80",
    warning: "#fbbf24",
    exited: "#fb7185",
  };

  const activeColor = colors[status] || colors.exited;

  return (
    <div
      style={{
        width: "10px",
        height: "10px",
        borderRadius: "50%",
        backgroundColor: activeColor,
        position: "relative",
        display: "inline-block",
        marginRight: "10px",
        boxShadow:
          status === "running" ? "0 0 0 0 rgba(74, 222, 128, 0.7)" : "none",
        animation: status === "running" ? "pulse 2s infinite" : "none",
      }}
    >
      <style jsx>{`
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.7);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(74, 222, 128, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(74, 222, 128, 0);
          }
        }
      `}</style>
    </div>
  );
};

export default StatusPulse;
