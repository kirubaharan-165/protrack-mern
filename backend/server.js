import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();          // Load .env variables
connectDB();              // Connect MongoDB

const app = express();    // Create express server

// ===== Middleware =====
app.use(cors());          // Allow frontend requests
app.use(express.json());  // Read JSON body

// ===== Routes =====
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("ProTrack API Running");
});

// ===== Start Server =====
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
