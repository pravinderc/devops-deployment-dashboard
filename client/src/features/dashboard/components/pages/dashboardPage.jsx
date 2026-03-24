import React, { useEffect, useState } from "react";
import axios from "axios";
import StatsCard from "../StatsCards";
import LiveTerminal from "../LiveTerminal";
import StatusPulse from "../../../../shared/components/StatusPulse";
import HealthRibbon from "../HealthRibbon";
import APMWidget from "../APMWidget";
import PipelineStatus from "../PipelineStatus";

// Removed unused APM socket and useEffect

const DashboardPage = ({ user }) => {
  const [stats, setStats] = useState({
    cpuUsage: 0,
    memoryUsage: 0,
    activeContainers: 0,
    networkLatency: 0,
  });
  const [socketConnected, setSocketConnected] = useState(true);
  const [apmData, setApmData] = useState({ latency: 124, rpm: 450 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/stats");
        setStats(response.data);
      } catch (err) {
        console.error("Failed to fetch live stats:", err);
        setStats({
          cpuUsage: 42,
          memoryUsage: 6.2,
          activeContainers: 12,
          networkLatency: 120,
        });
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#1a252f",
        minHeight: "100vh",
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <StatusPulse status={socketConnected ? "running" : "exited"} />
          <h1 style={{ margin: 0 }}>Live System Monitor</h1>
          <HealthRibbon history={[true, true, false, true, true]} />
        </div>
        <p>Welcome, {user?.name || "Admin"}</p>
      </header>

      {/* Stats Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <StatsCard
          title="CPU Usage"
          value={stats.cpuUsage}
          unit="%"
          status={
            stats.cpuUsage > 80
              ? "critical"
              : stats.cpuUsage > 60
                ? "warning"
                : "healthy"
          }
        />
        <StatsCard
          title="Memory"
          value={stats.memoryUsage}
          unit="GB"
          status={
            stats.memoryUsage > 8
              ? "critical"
              : stats.memoryUsage > 5
                ? "warning"
                : "healthy"
          }
        />
        <StatsCard
          title="Active Containers"
          value={stats.activeContainers}
          unit="Pods"
          status="healthy"
        />
        <StatsCard
          title="Network Latency"
          value={stats.networkLatency}
          unit="ms"
          status={
            stats.networkLatency > 200
              ? "critical"
              : stats.networkLatency > 100
                ? "warning"
                : "healthy"
          }
        />
      </div>

      {/* APM and Pipeline Row */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <APMWidget latency={apmData.latency} rpm={apmData.rpm} />
        <div style={{ flex: 2 }}>
          <PipelineStatus currentStage="Security Scan" />
        </div>
      </div>

      {/* Deployment Monitoring Sections */}
      <div style={{ marginTop: "30px" }}>
        {/* Deployment Pipeline */}
        <div style={sectionStyle}>
          <h3 style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
            DEPLOYMENT PIPELINE
          </h3>
          <div
            style={{
              backgroundColor: "#1e293b",
              height: "8px",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: "85%",
                height: "100%",
                backgroundColor: "#4ade80",
              }}
            ></div>
          </div>
          <p style={{ color: "#64748b", fontSize: "0.8rem", marginTop: "8px" }}>
            Build B-992: Passed (85%)
          </p>
        </div>

        {/* Service Uptime */}
        <div style={sectionStyle}>
          <h3 style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
            SERVICE UPTIME (24hr)
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, 1fr)",
              gap: "4px",
              marginTop: "10px",
            }}
          >
            {Array.from({ length: 24 }, (_, i) => (
              <div
                key={i}
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "2px",
                  backgroundColor: i < 22 ? "#4ade80" : "#fb7185",
                }}
              />
            ))}
          </div>
          <p style={{ color: "#64748b", fontSize: "0.8rem", marginTop: "8px" }}>
            22/24 hrs healthy
          </p>
        </div>

        {/* Request Rate */}
        <div style={sectionStyle}>
          <h3 style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
            REQUEST RATE (rpm)
          </h3>
          <svg
            width="100%"
            height="60"
            viewBox="0 0 200 60"
            style={{ marginTop: "10px" }}
          >
            <path
              d="M10 50 Q 60 20, 110 45 Q 160 25, 190 40 L190 60 L10 60 Z"
              fill="#38bdf8"
              opacity="0.3"
            />
            <path
              d="M10 50 Q 60 20, 110 45 Q 160 25, 190 40"
              stroke="#38bdf8"
              strokeWidth="3"
              fill="none"
            />
          </svg>
          <p style={{ color: "#64748b", fontSize: "0.8rem", marginTop: "8px" }}>
            Peak: 245 rpm
          </p>
        </div>

        {/* Latest Deployments */}
        <div style={sectionStyle}>
          <h3 style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
            LATEST DEPLOYMENTS
          </h3>
          <div style={feedItemStyle}>
            <div style={{ display: "flex", gap: "10px" }}>
              <span style={{ color: "#4ade80" }}>●</span>
              <span style={{ fontWeight: "bold" }}>B-992</span>
              <code style={{ color: "#38bdf8" }}>[a7f2e1]</code>
            </div>
            <span style={{ color: "#64748b", fontSize: "0.8rem" }}>
              10m ago
            </span>
          </div>
          <div style={feedItemStyle}>
            <div style={{ display: "flex", gap: "10px" }}>
              <span style={{ color: "#fb7185" }}>●</span>
              <span style={{ fontWeight: "bold" }}>B-991</span>
              <code style={{ color: "#38bdf8" }}>[88d1c2]</code>
            </div>
            <span style={{ color: "#64748b", fontSize: "0.8rem" }}>1h ago</span>
          </div>
        </div>

        {/* Live Terminal */}
        <LiveTerminal />
      </div>
    </div>
  );
};

const sectionStyle = {
  backgroundColor: "#1e293b",
  borderRadius: "12px",
  padding: "20px",
  marginBottom: "20px",
  border: "1px solid rgba(255,255,255,0.05)",
};

const feedItemStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "12px 0",
  borderBottom: "1px solid rgba(255,255,255,0.05)",
};

export default DashboardPage;
