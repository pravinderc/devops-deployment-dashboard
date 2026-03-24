import mongoose from "mongoose";

const DeploymentSchema = new mongoose.Schema({
  deployId: { type: String, required: true }, // e.g., #B-2026
  user: { type: String, required: true }, // Who triggered it
  branch: { type: String, default: "main" },
  status: { type: String, enum: ["Success", "Failed"], required: true },
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.model("Deployment", DeploymentSchema);
