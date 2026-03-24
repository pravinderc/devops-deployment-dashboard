import express from "express";
import Log from "../models/Log.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    const logs = await Log.find(filter).sort({ timestamp: -1 }).limit(50);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
