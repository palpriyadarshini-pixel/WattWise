const express = require("express");

const router = express.Router();

router.post("/detect", (req, res) => {
  const { current, expected, consumption } = req.body;

  // Support the existing WattWise consumption-array format
  if (Array.isArray(consumption) && consumption.length > 0) {
    const values = consumption.map(Number);

    const average =
      values.reduce((sum, value) => sum + value, 0) / values.length;

    const latestValue = values[values.length - 1];

    const threshold = average * 1.5;
    const anomaly = latestValue > threshold;

    const deviation =
      average === 0
        ? 0
        : ((latestValue - average) / average) * 100;

    const score = Math.min(
      100,
      Math.max(0, Math.round(50 + deviation))
    );

    return res.json({
      success: true,
      anomaly,
      current: latestValue,
      expected: Number(average.toFixed(2)),
      deviation: Number(deviation.toFixed(2)),
      score,
      message: anomaly
        ? "Unusually high energy consumption detected."
        : "Consumption is within the expected range."
    });
  }

  // Support individual WattWise room analysis
  if (
    current === undefined ||
    expected === undefined ||
    Number(expected) <= 0
  ) {
    return res.status(400).json({
      success: false,
      message:
        "Provide either consumption array or current and expected values."
    });
  }

  const currentLoad = Number(current);
  const expectedLoad = Number(expected);

  const deviation =
    ((currentLoad - expectedLoad) / expectedLoad) * 100;

  const absoluteDeviation = Math.abs(deviation);

  const anomaly = deviation > 20;

  const score = Math.min(
    100,
    Math.max(
      0,
      Math.round(absoluteDeviation * 1.5)
    )
  );

  let severity = "Normal";

  if (score >= 80) {
    severity = "Critical";
  } else if (score >= 50) {
    severity = "Warning";
  }

  res.json({
    success: true,
    anomaly,
    current: currentLoad,
    expected: expectedLoad,
    deviation: Number(deviation.toFixed(2)),
    score,
    severity,
    message: anomaly
      ? "Unusual energy consumption detected."
      : "Energy consumption is within the expected range."
  });
});

module.exports = router;