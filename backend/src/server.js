const express = require("express");
const cors = require("cors");
require("dotenv").config();

const energyRoutes = require("./routes/energy.routes");
const anomalyRoutes = require("./routes/anomaly.routes");
const billRoutes = require("./routes/bill.routes");
const recommendationRoutes = require("./routes/recommendation.routes");



const app = express();

const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "WattWise API is running",
    status: "success",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "WattWise Backend",
  });
});

app.use("/api/energy", energyRoutes);
app.use("/api/anomaly", anomalyRoutes);
app.use("/api/bill", billRoutes);
app.use("/api/recommendations", recommendationRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

app.listen(PORT, () => {
  console.log(`WattWise backend running on http://localhost:${PORT}`);
});