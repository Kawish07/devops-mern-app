const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const mongoose = require("mongoose");
const tasksRouter = require("./routes/tasks");

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || true }));
app.use(express.json());
if (process.env.NODE_ENV !== "test") app.use(morgan("combined"));

// Liveness: is the process up? (used by Docker/Kubernetes health checks)
app.get("/health", (req, res) => res.json({ status: "ok" }));

// Readiness: can the app serve traffic? (database connected)
app.get("/ready", (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({ database: connected ? "up" : "down" });
});

app.use("/api/tasks", tasksRouter);

app.use((req, res) => res.status(404).json({ error: "Not found" }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
