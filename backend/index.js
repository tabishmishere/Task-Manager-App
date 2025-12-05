import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
import cors from "cors";

dotenv.config();
connectDB();

const app = express();

// ✅ PROPER CORS FIX
app.use(cors());

app.use(express.json());
app.use("/api/tasks", taskRoutes);

// ✅ ✅ ✅ LOCKED TO 5000
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () =>
  console.log(`Server Running on http://localhost:${PORT}`)
);

