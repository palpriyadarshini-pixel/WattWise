import { useEffect, useState } from "react";

import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Brain,
  Building2,
  ChevronRight,
  CircleDollarSign,
  Gauge,
  Home,
  Lightbulb,
  Menu,
  Settings,
  ShieldAlert,
  Trophy,
  Zap,
  TrendingDown,
  Target,
  Medal,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Flame,
  TrendingUp,
} from "lucide-react";

import {
  roomData,
  consumptionHistory,
  deviceData,
  anomalyData,
  recommendations,
  leaderboard,
  billingData,
  calculateAnomalyScore,
  calculateProjectedBill,
} from "./data/energyData";

import BillPredict from "./modules/bill-predict/BillPredict";

import AnomalyGuard from "./modules/anomaly-guard/AnomalyGuard";

import EnergyPulse from "./modules/energy-pulse/EnergyPulse";

import EcoAdvisor from "./modules/eco-advisor/EcoAdvisor";

const navigation = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "energy", label: "EnergyPulse", icon: Zap },
  { id: "rooms", label: "Rooms & Devices", icon: Building2 },
  { id: "anomaly", label: "AnomalyGuard", icon: ShieldAlert },
  { id: "bill", label: "BillPredict", icon: CircleDollarSign },
  { id: "advisor", label: "EcoAdvisor", icon: Brain },
  { id: "arena", label: "EnergyArena", icon: Trophy },
];

const rooms = [
  {
    room: "101",
    power: "0.82 kW",
    today: "6.2 kWh",
    status: "Normal",
  },
  {
    room: "102",
    power: "1.10 kW",
    today: "8.4 kWh",
    status: "Normal",
  },
  {
    room: "203",
    power: "1.64 kW",
    today: "11.2 kWh",
    status: "High",
  },
  {
    room: "204",
    power: "0.91 kW",
    today: "7.1 kWh",
    status: "Normal",
  },
  {
    room: "312",
    power: "2.80 kW",
    today: "17.8 kWh",
    status: "Alert",
  },
];

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const activeItem = navigation.find((item) => item.id === activePage);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "open" : "collapsed"}`}>
        <div className="brand">
          <div className="brand-mark">
            <Zap size={22} strokeWidth={2.5} />
          </div>

          {sidebarOpen && (
            <div>
              <div className="brand-name">WATTWISE</div>
              <div className="brand-tagline">Energy Intelligence</div>
            </div>
          )}
        </div>

        <div className="sidebar-section">
          {sidebarOpen && <div className="section-label">PRODUCT</div>}

          {navigation.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;

            return (
              <button
                key={item.id}
                className={`nav-item ${active ? "active" : ""}`}
                onClick={() => setActivePage(item.id)}
                title={!sidebarOpen ? item.label : ""}
              >
                <Icon size={19} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </div>

        <div className="sidebar-bottom">
         <button
            className={`nav-item ${activePage === "alerts" ? "active" : ""}`}
            onClick={() => setActivePage("alerts")}
          >
            <Bell size={19} />
            {sidebarOpen && <span>Alerts</span>}
            {sidebarOpen && <span className="notification-dot">3</span>}
          </button>

         <button
            className={`nav-item ${activePage === "settings" ? "active" : ""}`}
            onClick={() => setActivePage("settings")}
          >
            <Settings size={19} />
            {sidebarOpen && <span>Settings</span>}
          </button>

          <div className="system-status">
            <span className="status-indicator"></span>

            {sidebarOpen && (
              <div>
                <div className="status-title">System Online</div>
                <div className="status-subtitle">Mock IoT layer active</div>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button
            className="icon-button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={20} />
          </button>

          <div className="breadcrumb">
            <span>WattWise</span>
            <ChevronRight size={15} />
            <strong>{activeItem?.label}</strong>
          </div>

          <div className="topbar-right">
            <div className="live-status">
              <span></span>
              LIVE
            </div>

            <div className="location">
              <Building2 size={17} />
              <span>Hostel Residence</span>
            </div>

            <div className="avatar">W</div>
          </div>
        </header>

        <div className="page-content">
          {activePage === "dashboard" && <Dashboard />}
          {activePage === "energy" && <EnergyPulse />}
          {activePage === "rooms" && <Rooms />}
          {activePage === "anomaly" && <AnomalyGuard />}
          {activePage === "bill" && <BillPredict />}
          {activePage === "advisor" && <EcoAdvisor />}
          {activePage === "arena" && <EnergyArena />}
          {activePage === "alerts" && <Alerts />}
          {activePage === "settings" && <SettingsPage />}
        </div>
      </main>
    </div>
  );
}

function Dashboard() {
  const [currentLoad, setCurrentLoad] = useState(42.8);
const [liveConsumption, setLiveConsumption] = useState(1284);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentLoad((previous) => {
      const change = (Math.random() - 0.5) * 1.8;
      return Math.max(35, Math.min(50, previous + change));
    });

    setLiveConsumption((previous) => {
      return previous + Math.random() * 0.15;
    });
  }, 3000);

  return () => clearInterval(interval);
}, []);

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">ENERGY OPERATIONS</div>
          <h1>Good evening.</h1>
          <p>
            Here is what is happening across your hostel right now.
          </p>
        </div>

        <div className="date-chip">
          <Activity size={16} />
          Monitoring 48 rooms
        </div>
      </div>

      <div className="kpi-grid">
        <KpiCard
          icon={<Zap />}
          label="Today's Consumption"
          value={liveConsumption.toFixed(1)}
          unit="kWh"
          change="8.4%"
          changeText="vs yesterday"
          positive
        />

        <KpiCard
          icon={<Gauge />}
          label="Current Load"
          value={currentLoad.toFixed(1)}
          unit="kW"
          change="LIVE"
          changeText="real-time"
          live
        />

        <KpiCard
          icon={<CircleDollarSign />}
          label="Projected Bill"
          value="₹48,620"
          change="4.2%"
          changeText="vs last month"
        />

        <KpiCard
          icon={<Lightbulb />}
          label="Potential Savings"
          value="₹6,240"
          change="12.8%"
          changeText="identified savings"
          positive
        />
      </div>

      <div className="dashboard-grid">
        <section className="panel consumption-panel">
          <div className="panel-header">
            <div>
              <h2>Energy Consumption</h2>
              <p>Live power demand across the facility</p>
            </div>

            <div className="chart-period">
              <button className="selected">Today</button>
              <button>Week</button>
              <button>Month</button>
            </div>
          </div>

          <div className="chart">
            <div className="chart-y">
              <span>50</span>
              <span>40</span>
              <span>30</span>
              <span>20</span>
              <span>10</span>
              <span>0</span>
            </div>

            <div className="chart-area">
              <div className="grid-lines">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="bars">
                {consumptionHistory.map((item) => (
                  <div className="bar-column" key={item.time}>
                    <div
                      className="bar"
                      style={{ height: `${item.power * 2.25}px` }}
                    ></div>
                    <span>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="panel alerts-panel">
          <div className="panel-header">
            <div>
              <h2>Priority Alerts</h2>
              <p>Requires attention</p>
            </div>

            <span className="alert-count">3</span>
          </div>

          <AlertItem
            type="critical"
            title="Room 312"
            text="154% above baseline"
          />

          <AlertItem
            type="warning"
            title="Floor 2"
            text="Unusual night consumption"
          />

          <AlertItem
            type="info"
            title="Common Area"
            text="Lighting exceeded normal usage"
          />

          <button className="view-all">
            View all alerts <ChevronRight size={15} />
          </button>
        </section>
      </div>

      <div className="dashboard-grid bottom-grid">
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Top Savings Opportunities</h2>
              <p>Highest-impact actions identified by EcoAdvisor</p>
            </div>
          </div>

          <SavingsRow
            number="01"
            title="AC Optimization"
            description="Reduce average cooling setpoint"
            amount="₹2,140"
          />

          <SavingsRow
            number="02"
            title="Common Area Lighting"
            description="Optimize overnight lighting"
            amount="₹740"
          />

          <SavingsRow
            number="03"
            title="Idle Appliances"
            description="Reduce standby consumption"
            amount="₹530"
          />
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>EnergyArena</h2>
              <p>Top performing rooms this week</p>
            </div>

            <Trophy size={19} />
          </div>

          <RankRow rank="01" room="Room 204" score="94" />
          <RankRow rank="02" room="Room 118" score="89" />
          <RankRow rank="03" room="Room 302" score="85" />
          <RankRow rank="04" room="Room 211" score="81" />

          <button className="view-all">
            Open EnergyArena <ChevronRight size={15} />
          </button>
        </section>
      </div>
    </>
  );
}

function KpiCard({
  icon,
  label,
  value,
  unit,
  change,
  changeText,
  positive,
  live,
}) {
  return (
    <div className="kpi-card">
      <div className="kpi-top">
        <div className="kpi-icon">{icon}</div>
        {live && <span className="live-pill">● LIVE</span>}
      </div>

      <div className="kpi-label">{label}</div>

      <div className="kpi-value">
        {value}
        {unit && <small>{unit}</small>}
      </div>

      <div className={`kpi-change ${positive ? "positive" : ""}`}>
        {change} <span>{changeText}</span>
      </div>
    </div>
  );
}

function AlertItem({ type, title, text }) {
  return (
    <div className="alert-item">
      <div className={`alert-icon ${type}`}>
        {type === "critical" ? (
          <ShieldAlert size={17} />
        ) : type === "warning" ? (
          <AlertTriangle size={17} />
        ) : (
          <Bell size={17} />
        )}
      </div>

      <div className="alert-content">
        <strong>{title}</strong>
        <span>{text}</span>
      </div>

      <ChevronRight size={16} className="alert-arrow" />
    </div>
  );
}

function SavingsRow({ number, title, description, amount }) {
  return (
    <div className="savings-row">
      <div className="saving-number">{number}</div>

      <div className="saving-info">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>

      <div className="saving-amount">
        {amount}
        <small>/month</small>
      </div>
    </div>
  );
}

function RankRow({ rank, room, score }) {
  return (
    <div className="rank-row">
      <span className="rank-number">{rank}</span>
      <span className="rank-room">{room}</span>
      <span className="rank-score">{score}</span>
    </div>
  );
}

function Rooms() {
  return (
    <FeaturePage
      eyebrow="MODULE 02"
      title="Rooms & Devices"
      description="Track electricity consumption at room and device level."
      icon={<Building2 />}
    >
      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Room Consumption</h2>
           <p>{roomData.length} monitored rooms</p>
          </div>
        </div>

        <div className="table">
          <div className="table-head">
            <span>ROOM</span>
            <span>POWER</span>
            <span>TODAY</span>
            <span>STATUS</span>
          </div>

         {roomData.map((room) => (
            <div className="table-row" key={room.id}>
              <strong>Room {room.id}</strong>

              <span>
                {room.currentPower.toFixed(2)} kW
              </span>

              <span>
                {room.todayEnergy.toFixed(1)} kWh
              </span>

              <Status status={room.status} />
            </div>
          ))}
        </div>
      </section>
      <section className="panel" style={{ marginTop: "20px" }}>
        <div className="panel-header">
          <div>
            <h2>Device Consumption</h2>
            <p>Highest-impact devices currently being monitored.</p>
          </div>
        </div>

        <div className="table">
          <div className="table-head">
            <span>DEVICE</span>
            <span>ROOM</span>
            <span>POWER</span>
            <span>STATUS</span>
          </div>

          {deviceData.map((device) => (
            <div className="table-row" key={device.id}>
              <strong>{device.device}</strong>

              <span>Room {device.room}</span>

              <span>
                {device.power.toFixed(2)} kW
              </span>

              <Status status={device.status} />
            </div>
          ))}
        </div>
      </section>
    </FeaturePage>
  );
}


function EnergyArena() {

  const challenges = [
    {
      number: "01",
      title: "Reduce AC Usage",
      description:
        "Reduce unnecessary AC consumption during low-occupancy hours.",
      progress: 72,
      points: 5,
      status: "In progress",
      icon: <Zap size={18} />,
    },
    {
      number: "02",
      title: "Switch Off Unused Devices",
      description:
        "Eliminate standby consumption from devices that are not being used.",
      progress: 84,
      points: 3,
      status: "Almost complete",
      icon: <CheckCircle2 size={18} />,
    },
    {
      number: "03",
      title: "Beat Your Baseline",
      description:
        "Consume less electricity than your historical room baseline.",
      progress: 61,
      points: 10,
      status: "In progress",
      icon: <Target size={18} />,
    },
  ];

  return (
    <FeaturePage
      eyebrow="MODULE 06"
      title="EnergyArena"
      description="Track performance, reward efficient behavior, and turn energy savings into measurable progress."
      icon={<Trophy />}
    >
      <div className="arena-container">

        {/* TOP PERFORMANCE */}
        <div className="arena-performance-grid">

          <section className="panel arena-rank-card">
            <div className="panel-header">
              <div>
                <p className="arena-label">YOUR PERFORMANCE</p>
                <h2>Weekly Energy Score</h2>
                <p>Based on your consumption and improvement.</p>
              </div>

              <div className="arena-score-badge">
                <Trophy size={18} />
                <span>
                  {leaderboard.find((item) => item.room === "312")?.score ?? 0}
                </span>
              </div>
            </div>

            <div className="arena-score-row">
              <div>
                <span className="arena-small-label">Current Rank</span>
                <strong>#17</strong>
                <span className="arena-muted">out of 48 rooms</span>
              </div>

              <div>
                <span className="arena-small-label">Energy Reduced</span>
                <strong>2.4 kWh</strong>
                <span className="arena-positive">+1.8% improvement</span>
              </div>

              <div>
                <span className="arena-small-label">Points</span>
               <strong>
                  {leaderboard.find((item) => item.room === "312")?.score ?? 0}
                </strong>
                <span className="arena-muted">12 needed for Top 3</span>
              </div>
            </div>

            <div className="arena-progress-section">
              <div className="arena-progress-header">
                <span>Progress toward Top 3</span>
                <span>82 / 94</span>
              </div>

              <div className="arena-progress">
                <div
                  className="arena-progress-fill"
                  style={{
                    width: `${
                      ((leaderboard.find((item) => item.room === "312")?.score ?? 0) /
                        (leaderboard.find((item) => item.rank === 3)?.score ?? 1)) *
                      100
                    }%`,
                  }}
                />
              </div>

              <div className="arena-progress-footer">
                <span>
                  Current:{" "}
                  {leaderboard.find((item) => item.room === "312")?.score ?? 0}
                </span>

                <span>
                  Target:{" "}
                  {leaderboard.find((item) => item.rank === 3)?.score ?? 0}
                </span>
              </div>
            </div>
          </section>

          <section className="panel arena-status-card">
            <div className="panel-header">
              <div>
                <p className="arena-label">THIS WEEK</p>
                <h2>Energy Challenge</h2>
                <p>Keep improving your room's efficiency.</p>
              </div>

              <div className="arena-target-icon">
                <Target size={20} />
              </div>
            </div>

            <div className="arena-challenge-highlight">
              <div>
                <span>Current Goal</span>
                <strong>Beat your weekly baseline</strong>
              </div>

              <div className="arena-goal-value">
                <span>Goal</span>
                <strong>-10%</strong>
              </div>
            </div>

            <div className="arena-mini-stats">
              <div>
                <span>Current Usage</span>
                <strong>128.4 kWh</strong>
              </div>

              <div>
                <span>Baseline</span>
                <strong>142.7 kWh</strong>
              </div>
            </div>
          </section>
        </div>

        {/* CHALLENGES */}
        <section className="panel arena-challenges">
          <div className="panel-header">
            <div>
              <p className="arena-label">ACTIVE MISSIONS</p>
              <h2>Energy Challenges</h2>
              <p>Complete challenges to earn points and climb the leaderboard.</p>
            </div>

            <div className="arena-points">
              <Zap size={16} />
              <span>18 points available</span>
            </div>
          </div>

          <div className="arena-challenge-grid">
            {challenges.map((challenge) => (
              <div className="arena-challenge-card" key={challenge.number}>
                <div className="arena-challenge-top">
                  <span className="arena-challenge-number">
                    {challenge.number}
                  </span>

                  <div className="arena-challenge-icon">
                    {challenge.icon}
                  </div>

                  <span className="arena-challenge-points">
                    +{challenge.points} pts
                  </span>
                </div>

                <h3>{challenge.title}</h3>

                <p>{challenge.description}</p>

                <div className="arena-challenge-progress">
                  <div className="arena-progress-header">
                    <span>{challenge.status}</span>
                    <span>{challenge.progress}%</span>
                  </div>

                  <div className="arena-progress">
                    <div
                      className="arena-progress-fill"
                      style={{ width: `${challenge.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* LEADERBOARD */}
        <section className="panel arena-leaderboard">
          <div className="panel-header">
            <div>
              <p className="arena-label">PERFORMANCE</p>
              <h2>Energy Leaderboard</h2>
              <p>Ranked by efficiency and measurable improvement.</p>
            </div>

            <div className="arena-period">
              This week
            </div>
          </div>

          <div className="arena-table-header">
            <span>Rank</span>
            <span>Room</span>
            <span>Energy Reduced</span>
            <span>Improvement</span>
            <span>Score</span>
          </div>

          <div className="arena-table">
            {leaderboard.map((item) => (
              <div
                className={`arena-table-row ${
                  item.current ? "arena-current-row" : ""
                }`}
                key={item.room}
              >
                <div className="arena-rank">
                  {item.rank <= 3 ? (
                    <div className="arena-medal">
                      {item.rank === 1 ? "1" : item.rank === 2 ? "2" : "3"}
                    </div>
                  ) : (
                    <span>#{item.rank}</span>
                  )}
                </div>

                <div className="arena-room">
                  <strong>{item.room}</strong>
                  {item.current && <span>You</span>}
                </div>

               <div>{item.savings}</div>

                <div className="arena-positive">
                  Energy saved
                </div>

                <div className="arena-score">
                  {item.score}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </FeaturePage>
  );
}

function Alerts() {
  const [alerts, setAlerts] = useState(
  anomalyData.map((item, index) => ({
    id: index + 1,
    type:
      item.severity === "Critical"
        ? "critical"
        : "warning",
    room: item.room,
    title:
      item.severity === "Critical"
        ? "Abnormally high consumption"
        : "Unusual energy consumption",
    text: `${item.reason}. Consumption is ${item.deviation}% above the expected baseline.`,
    time:
      index === 0
        ? "8 min ago"
        : index === 1
        ? "24 min ago"
        : "1 hr ago",
    value: `${item.current.toFixed(2)} kW`,
    status: "Open",
  }))
);

  const resolveAlert = (id) => {
    setAlerts((previous) =>
      previous.map((alert) =>
        alert.id === id
          ? { ...alert, status: "Resolved" }
          : alert
      )
    );
  };

  const openAlerts = alerts.filter(
    (alert) => alert.status === "Open"
  ).length;

  return (
    <FeaturePage
      eyebrow="SYSTEM MONITORING"
      title="Alerts"
      description="Monitor abnormal energy behaviour and respond to issues across the residence."
      icon={<Bell />}
    >
      <div className="alerts-summary">
        <Metric title="Active Alerts" value={openAlerts} />
        <Metric
          title="Critical"
          value={
            alerts.filter(
              (alert) =>
                alert.type === "critical" && alert.status === "Open"
            ).length
          }
        />
        <Metric
          title="Warnings"
          value={
            alerts.filter(
              (alert) =>
                alert.type === "warning" && alert.status === "Open"
            ).length
          }
        />
        <Metric
          title="Resolved"
          value={
            alerts.filter(
              (alert) => alert.status === "Resolved"
            ).length
          }
        />
      </div>

      <section className="panel alerts-page-panel">
        <div className="panel-header">
          <div>
            <h2>Alert Center</h2>
            <p>Energy events requiring attention or review.</p>
          </div>

          <span className="alert-count">
            {openAlerts}
          </span>
        </div>

        <div className="alerts-list">
          {alerts.map((alert) => (
            <div
              className={`alert-page-item ${alert.type} ${
                alert.status === "Resolved"
                  ? "resolved"
                  : ""
              }`}
              key={alert.id}
            >
              <div className={`alert-icon ${alert.type}`}>
                {alert.type === "critical" ? (
                  <ShieldAlert size={19} />
                ) : alert.type === "warning" ? (
                  <AlertTriangle size={19} />
                ) : (
                  <Bell size={19} />
                )}
              </div>

              <div className="alert-page-content">
                <div className="alert-page-title">
                  <strong>{alert.title}</strong>

                  <span className={`alert-status ${alert.status.toLowerCase()}`}>
                    {alert.status}
                  </span>
                </div>

                <span className="alert-page-room">
                  {alert.room}
                </span>

                <p>{alert.text}</p>

                <div className="alert-page-meta">
                  <span>{alert.time}</span>
                  <span>{alert.value}</span>
                </div>
              </div>

              {alert.status === "Open" && (
                <button
                  className="alert-resolve-button"
                  onClick={() => resolveAlert(alert.id)}
                >
                  <CheckCircle2 size={15} />
                  Resolve
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </FeaturePage>
  );
}

function SettingsPage() {
  const [energyTarget, setEnergyTarget] = useState(10);
  const [alertThreshold, setAlertThreshold] = useState(20);
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);
    useEffect(() => {
    const storedSettings = localStorage.getItem(
      "wattwiseSettings"
    );

    if (storedSettings) {
      const settings = JSON.parse(storedSettings);

      setEnergyTarget(settings.energyTarget ?? 10);
      setAlertThreshold(settings.alertThreshold ?? 20);
      setNotifications(settings.notifications ?? true);
    }
  }, []);

 const saveSettings = () => {
    localStorage.setItem(
      "wattwiseSettings",
      JSON.stringify({
        energyTarget,
        alertThreshold,
        notifications,
      })
    );

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  return (
    <FeaturePage
      eyebrow="SYSTEM CONFIGURATION"
      title="Settings"
      description="Configure WattWise monitoring, alerts, and energy-efficiency preferences."
      icon={<Settings />}
    >
      <div className="settings-layout">

        <section className="panel settings-panel">
          <div className="panel-header">
            <div>
              <h2>Energy Preferences</h2>
              <p>Set the targets used by WattWise recommendations.</p>
            </div>
          </div>

          <div className="settings-field">
            <div>
              <strong>Energy reduction target</strong>
              <span>
                Target reduction compared with your baseline.
              </span>
            </div>

            <div className="settings-control">
              <input
                type="range"
                min="5"
                max="30"
                value={energyTarget}
                onChange={(e) =>
                  setEnergyTarget(Number(e.target.value))
                }
              />
              <strong>{energyTarget}%</strong>
            </div>
          </div>

          <div className="settings-divider"></div>

          <div className="settings-field">
            <div>
              <strong>Alert threshold</strong>
              <span>
                Trigger an alert when consumption exceeds the baseline by this amount.
              </span>
            </div>

            <div className="settings-control">
              <input
                type="range"
                min="5"
                max="50"
                value={alertThreshold}
                onChange={(e) =>
                  setAlertThreshold(Number(e.target.value))
                }
              />
              <strong>{alertThreshold}%</strong>
            </div>
          </div>
        </section>

        <section className="panel settings-panel">
          <div className="panel-header">
            <div>
              <h2>Notifications</h2>
              <p>Control how WattWise communicates important events.</p>
            </div>
          </div>

          <div className="settings-toggle-row">
            <div className="settings-toggle-info">
              <strong>Energy alerts</strong>
              <span>
                Receive notifications when unusual consumption is detected.
              </span>
            </div>

            <button
              className={`settings-toggle ${
                notifications ? "enabled" : ""
              }`}
              onClick={() => setNotifications(!notifications)}
              aria-label="Toggle notifications"
            >
              <span></span>
            </button>
          </div>

          <div className="settings-divider"></div>

          <div className="settings-info-box">
            <div className="settings-info-icon">
              <Zap size={17} />
            </div>

            <div>
              <strong>Mock IoT layer active</strong>
              <span>
                WattWise is currently using simulated smart-meter data
                for the hackathon prototype.
              </span>
            </div>
          </div>
        </section>

        <section className="panel settings-panel">
          <div className="panel-header">
            <div>
              <h2>System Information</h2>
              <p>Current WattWise prototype configuration.</p>
            </div>
          </div>

          <div className="settings-info-grid">
            <div>
              <span>Residence</span>
              <strong>Hostel Residence</strong>
            </div>

            <div>
              <span>Monitored Rooms</span>
             <strong>{roomData.length}</strong>
            </div>

            <div>
              <span>Data Source</span>
             <strong>Mock IoT layer active</strong>
            </div>

            <div>
              <span>System Status</span>
              <strong className="settings-online">
                ● Online
              </strong>
            </div>
          </div>
        </section>

        <div className="settings-save-row">
          {saved && (
            <span className="settings-saved">
              ✓ Settings saved successfully
            </span>
          )}

          <button
            className="settings-save-button"
            onClick={saveSettings}
          >
            <CheckCircle2 size={16} />
            Save Changes
          </button>
        </div>

      </div>
    </FeaturePage>
  );
}

function FeaturePage({ eyebrow, title, description, icon, children }) {
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">{eyebrow}</div>

          <div className="feature-title">
            <div className="feature-title-icon">{icon}</div>
            <h1>{title}</h1>
          </div>

          <p>{description}</p>
        </div>

        <div className="module-status">
          <span></span>
          Module Active
        </div>
      </div>

      {children}
    </>
  );
}

function Metric({ title, value }) {
  return (
    <div className="metric-card">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Status({ status }) {
  const className = status.toLowerCase();

  return <span className={`status-badge ${className}`}>{status}</span>;
}

function LogicStep({ title, value }) {
  return (
    <div className="logic-step">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Recommendation({
  priority,
  title,
  location,
  saving,
  detail,
}) {
  return (
    <div className="recommendation-card">
      <div className="recommendation-icon">
        <Lightbulb size={21} />
      </div>

      <div className="recommendation-content">
        <span className="recommendation-priority">{priority}</span>
        <h3>{title}</h3>
        <span className="recommendation-location">{location}</span>
        <p>{detail}</p>
      </div>

      <div className="recommendation-saving">
        <span>Potential saving</span>
        <strong>{saving}</strong>
        <small>/month</small>
      </div>
    </div>
  );
}

export default App;