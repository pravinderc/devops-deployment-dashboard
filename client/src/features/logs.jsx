import React from "react";

const LogsPage = ({ user }) => {
  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#1a252f",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1>Live System Logs</h1>
      <div
        style={{
          marginTop: "20px",
          height: "70vh",
          backgroundColor: "#000",
          padding: "20px",
          borderRadius: "8px",
          fontFamily: "monospace",
          fontSize: "14px",
          overflowY: "auto",
          border: "1px solid #34495e",
        }}
      >
        <div>[INFO] 2026-03-23 01:35: System monitor started</div>
        <div>[SUCCESS] 2026-03-23 01:36: All services healthy</div>
        <div>[WARNING] 2026-03-23 01:37: Memory usage at 75%</div>
        <div>[ERROR] 2026-03-23 01:38: nginx-web container restarted</div>
        <div>[INFO] 2026-03-23 01:39: Docker API connection established</div>
        <div>[SUCCESS] 2026-03-23 01:40: MongoDB connection healthy</div>
      </div>
    </div>
  );
};

export default LogsPage;
