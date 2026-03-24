import React, { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const LiveTerminal = () => {
  const [logs, setLogs] = useState([]);
  const terminalEndRef = useRef(null);

  useEffect(() => {
    socket.on("connect", () => {
      console.log("Socket.io connected");
    });

    socket.on("new-log", (log) => {
      console.log("New log received:", log);
      setLogs((prev) => [...prev.slice(-15), log]); // Keep only last 15 logs
    });

    return () => {
      socket.off("new-log");
      socket.off("connect");
    };
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div style={terminalStyle}>
      <div style={headerStyle}>🔴 Live System Logs (Socket.io)</div>
      <div style={bodyStyle}>
        {logs.length === 0 ? (
          <div
            style={{
              color: "#aaa",
              fontStyle: "italic",
              padding: "20px 0",
              textAlign: "center",
            }}
          >
            Waiting for real-time events... (Start server: cd server && npm
            start)
          </div>
        ) : (
          logs.map((log) => (
            <div key={log.id} style={{ marginBottom: "5px" }}>
              <span style={{ color: "#888" }}>[{log.timestamp}]</span>{" "}
              <span style={{ color: "#2ecc71" }}>{log.level}:</span>{" "}
              <span style={{ color: "#fff" }}>{log.message}</span>
            </div>
          ))
        )}
        <div ref={terminalEndRef} />
      </div>
    </div>
  );
};

const terminalStyle = {
  backgroundColor: "#000",
  borderRadius: "8px",
  overflow: "hidden",
  border: "1px solid #333",
  height: "300px",
  marginTop: "30px",
};
const headerStyle = {
  backgroundColor: "#111",
  padding: "12px 15px",
  color: "#0f0",
  fontSize: "13px",
  fontFamily: "monospace",
  borderBottom: "1px solid #333",
  fontWeight: "bold",
};
const bodyStyle = {
  padding: "15px",
  height: "240px",
  overflowY: "auto",
  fontFamily: "monospace",
  color: "#fff",
  fontSize: "14px",
  lineHeight: "1.4",
};

export default LiveTerminal;
