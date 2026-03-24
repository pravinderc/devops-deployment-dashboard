import { checkWebsiteStatus, getDockerStats } from '../services/deploymentService.js';

export const getFullSystemReport = async (req, res) => {
  try {
    // Check a specific service (like your company website or a microservice)
    const siteStatus = await checkWebsiteStatus('https://google.com');
    
    // Check local Docker containers
    const containers = await getDockerStats();

    res.json({
      siteStatus,
      containers,
      lastUpdated: new Date().toLocaleTimeString(),
      systemLoad: Math.random().toFixed(2) // Mocked system load
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to generate report" });
  }
};