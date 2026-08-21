const express = require("express");

const router = express.Router();

router.post("/", (req, res) => {
  const {
    consumption = 0,
    acUsage = 0,
    lightingUsage = 0,
    applianceUsage = 0,
  } = req.body;

  const recommendations = [];

  /*
   * AC OPTIMIZATION
   */
  if (Number(acUsage) > 1) {
    recommendations.push({
      id: 1,
      category: "Cooling",
      title: "Optimize AC temperature",
      location: "High-consumption rooms",
      recommendation:
        "Increase the AC setpoint during low-occupancy periods to reduce cooling demand.",
      priority: "HIGH IMPACT",
      saving: 1080,
    });
  }

  /*
   * LIGHTING OPTIMIZATION
   */
  if (Number(lightingUsage) > 0.5) {
    recommendations.push({
      id: 2,
      category: "Lighting",
      title: "Optimize lighting usage",
      location: "Common Areas",
      recommendation:
        "Switch off unnecessary lighting during low-occupancy and overnight periods.",
      priority: "MEDIUM IMPACT",
      saving: 740,
    });
  }

  /*
   * APPLIANCE OPTIMIZATION
   */
  if (Number(applianceUsage) > 1) {
    recommendations.push({
      id: 3,
      category: "Appliances",
      title: "Reduce standby consumption",
      location: "High-load rooms",
      recommendation:
        "Avoid running multiple high-power appliances simultaneously and reduce standby consumption.",
      priority: "MEDIUM IMPACT",
      saving: 530,
    });
  }

  /*
   * GENERAL OPTIMIZATION
   */
  if (recommendations.length === 0) {
    recommendations.push({
      id: 4,
      category: "General",
      title: "Maintain efficient consumption",
      location: "WattWise monitored area",
      recommendation:
        "Current consumption is within the expected range. Continue monitoring energy usage.",
      priority: "LOW IMPACT",
      saving: 0,
    });
  }

  const totalPotentialSavings = recommendations.reduce(
    (sum, item) => sum + Number(item.saving || 0),
    0
  );

  res.json({
    success: true,

    input: {
      consumption: Number(consumption),
      acUsage: Number(acUsage),
      lightingUsage: Number(lightingUsage),
      applianceUsage: Number(applianceUsage),
    },

    recommendations,

    totalPotentialSavings,
  });
});

module.exports = router;