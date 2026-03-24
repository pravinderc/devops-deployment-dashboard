import React, { useEffect, useState } from "react";
import axios from "axios";
import StatusPulse from "../shared/components/StatusPulse";

const ContainersPage = ({ user }) => {
  const [containers, setContainers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContainers = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/deployments/stats",
        );
        setContainers(response.data.containers || []);
      } catch (err) {
        console.error("Failed to fetch containers");
        // Dummy data for demo
        setContainers([
          { name: "nginx-proxy", status: "Up 2 hours" },
          { name: "mongodb-production", status: "Up 5 days" },
          { name: "redis-cache", status: "Exited (1) 10 mins ago" },
        ]);
      }
      setLoading(false);
    };

    fetchContainers();
  }, []);

  const getStatusStyle = (status) => ({
    padding: "4px 8px",
    borderRadius: "4px",
    fontSize: "12px",
    fontWeight: "bold",
    backgroundColor: status.includes("Up") ? "#27ae60" : "#e74c3c",
    color: "white",
  });

  const handleDeployNew = async () => {
    if (!user) return;
    try {
      const deployId = `#B-${Math.floor(Math.random() * 9000 + 1000)}`;
      await axios.post("http://localhost:5000/api/deployments/log", {
        deployId,
        user: user.name,
        branch: "main",
        status: "Success",
      });
      alert(`Deployment ${deployId} logged successfully! Check History page.`);
      // Refresh containers
      window.location.reload();
    } catch (err) {
      alert("Failed to log deployment");
    }
  };

  return (
    <div
      style={{
        color: "#2c3e50",
        padding: "20px",
        backgroundColor: "#1a252f",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1>📦 Container Management</h1>
        <button
          onClick={handleDeployNew}
          style={{
            padding: "12px 24px",
            backgroundColor: "#10b981",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          🚀 Deploy New
        </button>
      </div>
      {loading ? (
        <p>Scanning Docker Daemon...</p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr style={{ backgroundColor: "#34495e" }}>
              <th style={thStyle}>Container Name</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {containers.map((container, index) => {
              const [name, status] =
                container.name || container.status
                  ? [container.name || "Unknown", container.status || "Unknown"]
                  : container.split("|");
              return (
                <tr key={index} style={{ borderBottom: "1px solid #34495e" }}>
                  <td style={tdStyle}>
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <StatusPulse
                        status={status.includes("Up") ? "running" : "exited"}
                      />
                      <span>{name}</span>
                    </div>
                  </td>
                  <td style={tdStyle}>
                    <span style={getStatusStyle(status)}>
                      {status.includes("Up") ? "RUNNING" : "STOPPED"}
                    </span>
                  </td>
                  <td style={tdStyle}>
                    <button style={actionBtn}>Restart</button>
                    <button
                      style={{ ...actionBtn, backgroundColor: "#e67e22" }}
                    >
                      Logs
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

// Styles
const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  backgroundColor: "#2c3e50",
  borderRadius: "8px",
  overflow: "hidden",
  marginTop: "20px",
};
const thStyle = { padding: "15px", color: "white", textAlign: "left" };
const tdStyle = { padding: "15px", color: "#ecf0f1" };
const actionBtn = {
  marginRight: "10px",
  padding: "6px 12px",
  border: "none",
  borderRadius: "4px",
  backgroundColor: "#3498db",
  color: "white",
  cursor: "pointer",
};

export default ContainersPage;
