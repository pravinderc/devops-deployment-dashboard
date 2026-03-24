import express from "express";
import axios from "axios";
import Deployment from "../models/Deployment.js";

const router = express.Router();

router.get("/summary", async (req, res) => {
  try {
    const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    // 1. Get all deployments from the last 24 hours
    const recentDeploys = await Deployment.find({
      timestamp: { $gte: dayAgo },
    });

    const total = recentDeploys.length;
    const success = recentDeploys.filter((d) => d.status === "Success").length;
    const failed = total - success;
    const successRate = total > 0 ? ((success / total) * 100).toFixed(1) : 100;

    // 2. Identify the most active operator
    const operators = recentDeploys.map((d) => d.user);
    const operatorCounts = {};
    operators.forEach((op) => {
      operatorCounts[op] = (operatorCounts[op] || 0) + 1;
    });
    const topOperator =
      Object.keys(operatorCounts).length > 0
        ? Object.keys(operatorCounts).reduce((a, b) =>
            operatorCounts[a] > operatorCounts[b] ? a : b,
          )
        : "N/A";

    res.json({
      period: "Last 24 Hours",
      totalDeployments: total,
      successRate: `${successRate}%`,
      failedDeployments: failed,
      topOperator: topOperator,
      status: successRate > 90 ? "HEALTHY" : "CRITICAL",
    });
  } catch (err) {
    res.status(500).json({ message: "Error generating report" });
  }
});

router.post("/send-to-slack", async (req, res) => {
  const { totalDeployments, successRate, status } = req.body;

  const SLACK_WEBHOOK_URL =
    process.env.SLACK_WEBHOOK_URL || "YOUR_SLACK_WEBHOOK_URL_HERE";

  const reportMessage = {
    text: `📊 *System Health Briefing*\n*Status:* ${status}\n*Total Deploys:* ${totalDeployments}\n*Success Rate:* ${successRate}\n_Report generated from DevOps Console_`,
  };

  try {
    await axios.post(SLACK_WEBHOOK_URL, reportMessage);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to send to Slack" });
  }
});

export default router;
