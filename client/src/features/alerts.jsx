import React, { useEffect, useState } from "react";
import axios from "axios";

const AlertsPage = ({ user }) => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/logs?status=failure",
        );
        setAlerts(response.data);
      } catch (err) {
        console.error("Error fetching alerts");
        // Demo data
        setAlerts([
          {
            _id: 1,
            event: "HIGH_MEMORY_USAGE",
            message: "Memory exceeded 90% threshold",
            status: "failure",
            timestamp: new Date(Date.now() - 120000).toISOString(),
          },
          {
            _id: 2,
            event: "SERVICE_DOWNTIME",
            message: "nginx-web service unreachable",
            status: "failure",
            timestamp: new Date(Date.now() - 300000).toISOString(),
          },
          {
            _id: 3,
            event: "CONTAINER_RESTARTED",
            message: "redis-cache restarted automatically",
            status: "warning",
            timestamp: new Date(Date.now() - 600000).toISOString(),
          },
        ]);
      }
    };

    fetchAlerts();
  }, []);

  const noAlertStyle = {
    padding: "20px",
    backgroundColor: "#d4edda",
    color: "#155724",
    borderRadius: "8px",
    textAlign: "center",
    marginTop: "20px",
  };

  const alertCardStyle = (status) => ({
    backgroundColor: "white",
    borderLeft: `6px solid ${status === "failure" ? "#e74c3c" : "#f1c40f"}`,
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "4px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    color: "#2c3e50",
  });

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#1a252f",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1>⚠️ System Alerts</h1>
      {alerts.length === 0 ? (
        <div style={noAlertStyle}>
          ✅ All systems operational. No active alerts.
        </div>
      ) : (
        alerts.map((alert) => (
          <div key={alert._id} style={alertCardStyle(alert.status)}>
            <div style={{ fontWeight: "bold", fontSize: "1.1rem" }}>
              {alert.event}
            </div>
            <div style={{ margin: "5px 0" }}>{alert.message}</div>
            <div style={{ fontSize: "0.9rem", color: "#95a5a6" }}>
              Logged at: {new Date(alert.timestamp).toLocaleString()}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AlertsPage;
