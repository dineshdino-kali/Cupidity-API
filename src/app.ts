import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Load envs
dotenv.config();

// DB connect
import { connectDB } from "./config/db";

// Routes
import AuthRoutes from "./modules/auth/auth.routes";
import adminRoutes from "./routes/admin.route";
import { auth } from "./middleware/auth.middleware";

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Health / test endpoint
app.get("/", (req, res) => {
  res.send("Cupidity API is live 🚀");
});

// Public routes
app.use("/api/auth", AuthRoutes);

// Protected admin routes
app.use("/api/admin", auth, adminRoutes);

export default app;
