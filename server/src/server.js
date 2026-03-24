import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import connectDB from "./config/db.js";
import logRoutes from "./routes/logRoutes.js";
import { getDockerStats } from "./services/deploymentService.js";
import { monitorMiddleware } from "./middleware/monitor.js";

connectDB(); // Connect to MongoDB

const app = express();

// Enhanced CORS for frontend (http://localhost:5173 or 5174)
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST"],
    credentials: true,
  }),
);
app.use(express.json());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST"],
  },
});

// Socket.io logic - emit logs every 5 seconds (global)
setInterval(() => {
  const logEntry = {
    id: Date.now(),
    timestamp: new Date().toLocaleTimeString(),
    message: `Container ${Math.floor(Math.random() * 5)} health check passed.`,
    level: "INFO",
  };
  io.emit("new-log", logEntry);
}, 5000);

io.on("connection", (socket) => {
  console.log("⚡ User connected to Socket.io");

  // Send welcome log
  socket.emit("new-log", {
    id: Date.now(),
    timestamp: new Date().toLocaleTimeString(),
    message: "Connected to Live Stream...",
    level: "INFO",
  });

  // Send logs every 3 seconds per connection
  const testInterval = setInterval(() => {
    socket.emit("new-log", {
      id: Date.now(),
      timestamp: new Date().toLocaleTimeString(),
      message: `Health check: Service ${Math.floor(Math.random() * 10)} is stable.`,
      level: "SUCCESS",
    });
  }, 3000);

  socket.on("disconnect", () => {
    clearInterval(testInterval);
    console.log("User disconnected");
  });
});

// Stats route - Real OS data
app.get("/api/stats", (req, res) => {
  const os = require("os");
  res.json({
    cpuUsage: (os.loadavg()[0] * 10).toFixed(1),
    memoryUsage: ((os.totalmem() - os.freemem()) / 1024 / 1024 / 1024).toFixed(
      1,
    ),
    uptime: (os.uptime() / 3600).toFixed(1) + " hrs",
    activeContainers: 12,
    networkLatency: Math.floor(Math.random() * 200),
    status: "healthy",
  });
});

// Auth login
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    if (email === "admin@devops.com" && password === "1234") {
      res.json({
        success: true,
        user: { name: "Admin User", role: "DevOps-Lead", email },
      });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Deployments stats
app.get("/api/deployments/stats", async (req, res) => {
  try {
    const containers = await getDockerStats();
    res.json({ containers });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to fetch docker stats", containers: [] });
  }
});

// Log routes
app.use(monitorMiddleware(io));
app.use("/api/logs", logRoutes);

// Deployment routes
import deploymentRoutes from "./routes/deploymentRoutes.js";
app.use("/api/deployments", deploymentRoutes);

// Report routes
import reportRoutes from "./routes/reportRoutes.js";
app.use("/api/reports", reportRoutes);

// Note: /report now handled by deploymentRoutes.js

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`🚀 Real-time Server + Socket.io on http://localhost:${PORT}`);
  console.log("✅ CORS enabled for localhost:5173/5174");
});
