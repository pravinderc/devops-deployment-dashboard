import mongoose from "mongoose";

const logSchema = new mongoose.Schema({
  event: { type: String, required: true }, // e.g., "Deployment Started"
  status: {
    type: String,
    enum: ["success", "failure", "info"],
    default: "info",
  },
  message: { type: String },
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.model("Log", logSchema);
