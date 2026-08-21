const express = require("express");

const router = express.Router();

router.post("/predict", (req, res) => {
  const {
    monthlyConsumption,
    rate = 8
  } = req.body;

  if (
    monthlyConsumption === undefined ||
    Number(monthlyConsumption) < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "A valid monthlyConsumption value is required."
    });
  }

  const consumption = Number(monthlyConsumption);
  const electricityRate = Number(rate);

  const estimatedBill = consumption * electricityRate;

  res.json({
    success: true,
    monthlyConsumption: consumption,
    rate: electricityRate,
    estimatedBill: Number(estimatedBill.toFixed(2)),
    currency: "INR"
  });
});

module.exports = router;