import React, { useEffect, useState } from 'react';
import axios from 'axios';
import StatsCard from '../components/StatsCard';

// Legacy dashboard - use /src/features/dashboard/components/pages/dashboardPage.jsx instead

  const [stats, setStats] = useState({ cpuUsage: 0, memoryUsage: 0, activeContainers: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/stats');
        setStats(response.data);
      } catch (error) {
        console.error("Error connecting to backend:", error);
      }
    };

    fetchData(); 
    const interval = setInterval(fetchData, 3000); // Auto-refresh every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1>System Overview</h1>
      <div style={{ display: 'flex', gap: '20px' }}>
        <StatsCard title="CPU" value={stats.cpuUsage} unit="%" status={stats.cpuUsage > 80 ? "critical" : "healthy"} />
        <StatsCard title="Memory" value={stats.memoryUsage} unit="GB" status="warning" />
        <StatsCard title="Active Pods" value={stats.activeContainers} unit="Containers" status="healthy" />
      </div>
    </div>
  );


export default DashboardPage;