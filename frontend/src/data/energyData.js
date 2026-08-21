export const datasetInfo = {
  source: "Simulated Smart-Meter Dataset",
  type: "Hackathon Prototype",
  roomsMonitored: 48,
  displayedRooms: 9,
  currency: "INR",
  tariffPerKwh: 2.64,
  updateInterval: "Simulated real-time",
};
export const roomData = [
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

export const consumptionHistory = [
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

export const deviceData = [
  {
    id: "AC-312",
    room: "312",
    device: "Air Conditioner",
    power: 1.82,
    status: "High",
  },
  {
    id: "AC-203",
    room: "203",
    device: "Air Conditioner",
    power: 1.14,
    status: "Normal",
  },
  {
    id: "LT-204",
    room: "204",
    device: "Lighting",
    power: 0.18,
    status: "Normal",
  },
  {
    id: "FAN-118",
    room: "118",
    device: "Ceiling Fan",
    power: 0.07,
    status: "Normal",
  },
  {
    id: "AC-405",
    room: "405",
    device: "Air Conditioner",
    power: 0.92,
    status: "Normal",
  },
];

export const anomalyData = [
  {
    room: "312",
    current: 2.8,
    expected: 1.1,
    deviation: 154,
    score: 92,
    severity: "Critical",
    reason: "Simultaneous high-load appliance usage",
  },
  {
    room: "203",
    current: 1.64,
    expected: 1.15,
    deviation: 43,
    score: 71,
    severity: "Warning",
    reason: "Above-normal cooling consumption",
  },
  {
    room: "Common Area",
    current: 2.1,
    expected: 1.4,
    deviation: 50,
    score: 76,
    severity: "Warning",
    reason: "Lighting remains active during low occupancy",
  },
];

export const recommendations = [
  {
    id: 1,
    priority: "HIGH IMPACT",
    title: "Optimize AC temperature",
    location: "Room 312",
    saving: 1080,
    action:
      "Increase the AC setpoint during low-occupancy periods to reduce cooling demand.",
  },
  {
    id: 2,
    priority: "MEDIUM IMPACT",
    title: "Optimize common-area lighting",
    location: "Common Room",
    saving: 740,
    action:
      "Automatically switch off lighting during overnight low-occupancy hours.",
  },
  {
    id: 3,
    priority: "MEDIUM IMPACT",
    title: "Reduce standby consumption",
    location: "Floor 2",
    saving: 530,
    action:
      "Identify appliances drawing power while rooms are unoccupied.",
  },
  {
    id: 4,
    priority: "LOW IMPACT",
    title: "Improve fan scheduling",
    location: "Floor 1",
    saving: 310,
    action:
      "Reduce unnecessary fan operation during periods of low occupancy.",
  },
];

export const leaderboard = [
  {
    rank: 1,
    room: "204",
    score: 94,
    savings: "18.4 kWh",
  },
  {
    rank: 2,
    room: "118",
    score: 89,
    savings: "15.7 kWh",
  },
  {
    rank: 3,
    room: "302",
    score: 85,
    savings: "13.2 kWh",
  },
  {
    rank: 4,
    room: "211",
    score: 81,
    savings: "11.9 kWh",
  },
  {
    rank: 5,
    room: "105",
    score: 79,
    savings: "10.8 kWh",
  },
  {
    rank: 17,
    room: "312",
    score: 63,
    savings: "2.1 kWh",
  },
];

export const billingData = {
  currentBill: 48620,
  projectedBill: 53840,
  previousBill: 49120,
  potentialSavings: 6240,
  currentUsage: 18430,
  projectedUsage: 20380,
  tariff: datasetInfo.tariffPerKwh,
};

export function calculateAnomalyScore(current, baseline) {
  const deviation = ((current - baseline) / baseline) * 100;

  return {
    deviation: Math.round(deviation),
    score: Math.min(
      100,
      Math.max(0, Math.round(50 + deviation / 2))
    ),
  };
}

export function calculateProjectedBill(
  currentUsage,
  tariff = 6.72
) {
  return Math.round(currentUsage * tariff);
}