import React, { useEffect, useState } from "react";
import axios from "axios";
import HealthReportModal from "./dashboard/components/HealthReportModal.jsx";

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [reportData, setReportData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const generateReport = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reports/summary");
      setReportData(res.data);
      setIsModalOpen(true);
    } catch (err) {
      console.error("Failed to generate report");
    }
  };

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/deployments/history",
        );
        setHistory(res.data);
      } catch (err) {
        console.error("Failed to load history");
      }
    };
    fetchHistory();
  }, []);

  // --- Filtering Logic ---
  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.deployId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div style={{ padding: "40px", maxWidth: "1400px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
          padding: "0 10px", // Matches the internal table padding
        }}
      >
        <h2 style={{ color: "#f1f5f9", margin: 0 }}>📜 Deployment History</h2>

        {/* --- Filter Bar --- */}
        <div style={{ display: "flex", gap: "15px" }}>
          <input
            type="text"
            placeholder="Search ID or Operator..."
            style={filterInputStyle}
            onChange={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
          />
          <select
            style={filterSelectStyle}
            onChange={(e) => setStatusFilter(e.target.value)}
            value={statusFilter}
          >
            <option value="All">All Statuses</option>
            <option value="Success">Success</option>
            <option value="Failed">Failed</option>
          </select>
          <button
            onClick={generateReport}
            style={{
              backgroundColor: "#38bdf8",
              border: "none",
              color: "white",
              padding: "10px 16px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              whiteSpace: "nowrap",
              fontSize: "0.9rem",
            }}
          >
            ⚡ Generate Health Brief
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "24px" }}>
        <div style={statCardStyle("total", history.length)}>
          <div style={statNumberStyle}>{history.length}</div>
          <div style={statLabelStyle}>Total Deploys</div>
        </div>
        <div
          style={statCardStyle(
            "success",
            Math.round(
              (history.filter((item) => item.status === "Success").length /
                (history.length || 1)) *
                100,
            ),
          )}
        >
          <div style={statNumberStyle}>
            $
            {Math.round(
              (history.filter((item) => item.status === "Success").length /
                (history.length || 1)) *
                100,
            )}
            %
          </div>
          <div style={statLabelStyle}>Success Rate</div>
        </div>
        <div style={statCardStyle("branch", "main")}>
          <div style={statNumberStyle}>main</div>
          <div style={statLabelStyle}>Active Branch</div>
        </div>
      </div>

      {/* --- Table --- */}
      <div style={tableWrapper}>
        <table style={tableStyle}>
          <thead>
            <tr style={headerRowStyle}>
              <th style={{ ...thStyle, width: "15%" }}>ID</th>
              <th style={{ ...thStyle, width: "25%" }}>Operator</th>
              <th style={{ ...thStyle, width: "15%" }}>Branch</th>
              <th style={{ ...thStyle, width: "20%" }}>Status</th>
              <th style={{ ...thStyle, width: "25%" }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredHistory.map((item) => (
              <tr
                key={item._id}
                style={rowStyle}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    "rgba(255,255,255,0.03)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "transparent")
                }
              >
                <td style={tdStyle}>
                  <code style={{ color: "#38bdf8" }}>{item.deployId}</code>
                </td>
                <td style={tdStyle}>{item.user}</td>
                <td style={tdStyle}>
                  <code>{item.branch}</code>
                </td>
                <td style={tdStyle}>
                  <span style={statusBadge(item.status)}>{item.status}</span>
                </td>
                <td style={tdStyle}>
                  {new Date(item.timestamp).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredHistory.length === 0 ? (
          <div
            style={{
              padding: "80px",
              textAlign: "center",
              color: "#64748b",
              background: "rgba(30, 41, 59, 0.5)",
              borderRadius: "12px",
              border: "1px dashed rgba(255,255,255,0.1)",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "10px" }}>📁</div>
            <p style={{ margin: 0 }}>
              No deployment records found in the database.
            </p>
            <p style={{ fontSize: "0.8rem" }}>
              Trigger a new deployment to see history here.
            </p>
          </div>
        ) : null}
      </div>

      <HealthReportModal
        data={reportData}
        onClose={() => {
          setIsModalOpen(false);
          setReportData(null);
        }}
      />
    </div>
  );
};

// --- Filter Styles ---
const filterInputStyle = {
  backgroundColor: "#0f172a",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "white",
  padding: "10px 15px",
  borderRadius: "8px",
  outline: "none",
  width: "250px",
};

const filterSelectStyle = {
  backgroundColor: "#0f172a",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "white",
  padding: "10px",
  borderRadius: "8px",
  cursor: "pointer",
};

// --- Existing Table Styles ---
const tableWrapper = {
  backgroundColor: "#1e293b",
  borderRadius: "16px",
  overflow: "hidden",
  border: "1px solid rgba(255,255,255,0.05)",
};
const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  color: "#cbd5e1",
  textAlign: "left",
  tableLayout: "fixed", // This forces columns to respect the width you set
};
const headerRowStyle = { backgroundColor: "rgba(0,0,0,0.2)" };
const thStyle = {
  padding: "16px 20px",
  fontSize: "0.8rem",
  textTransform: "uppercase",
  color: "#94a3b8",
  borderBottom: "2px solid rgba(255,255,255,0.05)",
};
const tdStyle = {
  padding: "16px 20px",
  borderBottom: "1px solid rgba(255,255,255,0.02)",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis", // Prevents long IDs from breaking the layout
};
const rowStyle = { transition: "0.2s" };

const statCardStyle = (type, value) => ({
  backgroundColor: "#1e293b",
  padding: "20px",
  borderRadius: "12px",
  border: "1px solid rgba(255,255,255,0.05)",
  flex: "1",
  maxWidth: "200px",
  textAlign: "center",
});

const statNumberStyle = {
  fontSize: "2rem",
  fontWeight: "bold",
  color: "#38bdf8",
  marginBottom: "5px",
};

const statLabelStyle = {
  color: "#94a3b8",
  fontSize: "0.85rem",
  textTransform: "uppercase",
};

const statusBadge = (status) => ({
  padding: "4px 10px",
  borderRadius: "6px",
  fontSize: "0.75rem",
  fontWeight: "bold",
  backgroundColor:
    status === "Success"
      ? "rgba(74, 222, 128, 0.1)"
      : "rgba(251, 113, 133, 0.1)",
  color: status === "Success" ? "#4ade80" : "#fb7185",
  border: `1px solid ${status === "Success" ? "#4ade8033" : "#fb718533"}`,
});

export default HistoryPage;
