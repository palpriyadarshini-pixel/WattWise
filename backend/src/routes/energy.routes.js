const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  /*
   * Simulated smart-meter / IoT data
   * Used for the WattWise hackathon prototype.
   */

  const rooms = [
    {
      id: "101",
      floor: 1,
      currentPower: 0.82,
      todayEnergy: 6.2,
      baseline: 0.95,
      voltage: 231.4,
      frequency: 50,
      status: "Normal",
    },

    {
      id: "102",
      floor: 1,
      currentPower: 1.10,
      todayEnergy: 8.4,
      baseline: 1.05,
      voltage: 230.8,
      frequency: 50,
      status: "Normal",
    },

    {
      id: "118",
      floor: 1,
      currentPower: 0.64,
      todayEnergy: 5.1,
      baseline: 0.82,
      voltage: 231.1,
      frequency: 50,
      status: "Normal",
    },

    {
      id: "203",
      floor: 2,
      currentPower: 1.64,
      todayEnergy: 11.2,
      baseline: 1.15,
      voltage: 229.8,
      frequency: 50,
      status: "High",
    },

    {
      id: "204",
      floor: 2,
      currentPower: 0.91,
      todayEnergy: 7.1,
      baseline: 1.02,
      voltage: 231.7,
      frequency: 50,
      status: "Normal",
    },

    {
      id: "211",
      floor: 2,
      currentPower: 0.73,
      todayEnergy: 5.8,
      baseline: 0.89,
      voltage: 230.9,
      frequency: 50,
      status: "Normal",
    },

    {
      id: "302",
      floor: 3,
      currentPower: 0.78,
      todayEnergy: 6.1,
      baseline: 0.91,
      voltage: 231.5,
      frequency: 50,
      status: "Normal",
    },

    {
      id: "312",
      floor: 3,
      currentPower: 2.80,
      todayEnergy: 17.8,
      baseline: 1.10,
      voltage: 228.6,
      frequency: 50,
      status: "Alert",
    },

    {
      id: "405",
      floor: 4,
      currentPower: 1.04,
      todayEnergy: 8.2,
      baseline: 1.00,
      voltage: 230.7,
      frequency: 50,
      status: "Normal",
    },
  ];

  const consumptionHistory = [
    { time: "06:00", power: 18 },
    { time: "08:00", power: 24 },
    { time: "10:00", power: 31 },
    { time: "12:00", power: 38 },
    { time: "14:00", power: 35 },
    { time: "16:00", power: 29 },
    { time: "18:00", power: 41 },
    { time: "20:00", power: 47 },
    { time: "22:00", power: 39 },
  ];

  res.json({
    success: true,

    source: "Simulated Smart-Meter Dataset",

    roomsMonitored: 48,

    displayedRooms: rooms.length,

    rooms,

    consumptionHistory,

    updateInterval: "Simulated real-time",
  });
});

module.exports = router;