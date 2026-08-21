# WattWise

## Intelligent Energy Monitoring, Anomaly Detection & Optimization Platform

WattWise is a modular energy-intelligence platform designed to help residential and institutional buildings monitor electricity consumption, detect abnormal usage, predict energy costs, and identify practical opportunities for reducing energy consumption.

The platform combines room-level energy monitoring, anomaly detection, bill forecasting, and optimization recommendations into a single modular application.

---

## Problem Statement

Electricity consumption in hostels, residences, and institutional buildings is often monitored only at an aggregate level.

This makes it difficult to:

- Identify which rooms are consuming excessive electricity
- Detect abnormal consumption patterns
- Understand why energy usage increases
- Estimate the impact of inefficient appliance usage
- Predict upcoming electricity bills
- Convert energy data into actionable saving recommendations

WattWise addresses this problem by transforming energy-consumption data into monitoring insights, anomaly alerts, cost forecasts, and optimization recommendations.

---

# Solution

WattWise provides four major modular intelligence features:

### 1. EnergyPulse

Real-time and simulated room-level energy monitoring.

Provides:

- Current power consumption
- Daily energy consumption
- Active-room monitoring
- Voltage and frequency information
- Simulated IoT sensor feed

---

### 2. AnomalyGuard

Detects unusual electricity consumption by comparing current usage against expected baselines.

Provides:

- Active anomaly detection
- Risk scoring
- Baseline deviation
- Current vs expected load comparison
- Detection explanations
- Recommended operational action

Example:

A room consuming 2.80 kW against an expected baseline of 1.10 kW can be identified as a high-risk anomaly.

---

### 3. BillPredict

Forecasts electricity costs based on current consumption.

Provides:

- Current bill
- Previous bill
- Projected bill
- Effective tariff calculation
- Projected increase
- What-if savings calculation
- Optimized bill estimation
- Forecast confidence indicator

Users can simulate different consumption-reduction percentages and immediately see the estimated financial impact.

---

### 4. EcoAdvisor

Converts energy patterns and detected issues into actionable energy-saving recommendations.

Provides:

- Optimization recommendations
- Potential monthly savings
- Applied recommendation tracking
- Energy-efficiency score
- Optimization progress
- Estimated financial impact

---

# Modular Architecture

WattWise is designed around independently separable features.

```text
WattWise
│
├── Main Application
│
├── EnergyPulse
│   └── Energy monitoring
│
├── AnomalyGuard
│   └── Consumption anomaly detection
│
├── BillPredict
│   └── Electricity cost forecasting
│
└── EcoAdvisor
    └── Energy optimization recommendations

---

## Key Features

-  Interactive energy consumption dashboard
-  Daily/monthly consumption analytics
-  Electricity cost estimation
-  Appliance-level energy analysis
-  Consumption trend visualization
-  High-usage/anomaly identification
-  Energy-saving recommendations
-  What-if energy-saving simulation
-  Responsive user interface

---

##  Tech Stack

- **React**
- **Vite**
- **JavaScript / JSX**
- **Tailwind CSS**
- **Lucide React**
- **Recharts**
- **Git & GitHub**

---

##  Data

The current hackathon MVP uses **dataset-based and/or simulated data** for demonstration.

It does not claim to receive real-time smart-meter data unless an actual meter/API integration is implemented.

Future versions can integrate smart meters, IoT devices, utility APIs, and real-time consumption data.

---

##  Run Locally

### Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd wattwise