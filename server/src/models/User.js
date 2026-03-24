import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Hash in production
  name: { type: String, required: true },
  role: {
    type: String,
    enum: ["DevOps-Lead", "Admin", "Viewer"],
    default: "Viewer",
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("User", userSchema);
