import express from "express";
import allRoutes from "./routes/index.js";

const app = express();

// ── Global Middleware ─────────────────────────────────────
app.use(express.json());            // parse JSON body
app.use(express.urlencoded({ extended: true })); // parse form body

// ── API Routes ────────────────────────────────────────────
app.use("/api/v1", allRoutes);

// ── 404 Handler ───────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

export default app;