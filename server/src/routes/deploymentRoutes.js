import express from "express";
import { sendSlackNotification } from "../utils/slack.js";
import { getFullSystemReport } from "../controllers/deploymentController.js";
import Deployment from "../models/Deployment.js";

const router = express.Router();

router.get("/report", getFullSystemReport);

// Fetch all deployment history
router.get("/history", async (req, res) => {
  try {
    const history = await Deployment.find().sort({ timestamp: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: "Error fetching history" });
  }
});

// Log a new deployment (called when "Deploy" button is clicked)
router.post("/log", async (req, res) => {
  try {
    const newLog = new Deployment(req.body);
    await newLog.save();

    // TRIGGER SLACK ALERT HERE
    await sendSlackNotification(newLog);

    res.status(201).json(newLog);
  } catch (err) {
    res.status(400).json({ message: "Error logging deployment" });
  }
});

export default router;
