require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const endpointRoutes = require("./routes/endpointRoutes");
const errorHandler = require("./middlewares/errorHandler");
const startMonitorJob = require("./jobs/monitorJob");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);
app.use(express.json());

// Routes
app.use("/api/endpoints", endpointRoutes);

// Health check route
app.get("/api/health", (req, res) => res.json({ status: "OK" }));

// Error handler (must be last)
app.use(errorHandler);

// Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    startMonitorJob();
  });
});

module.exports = app;
