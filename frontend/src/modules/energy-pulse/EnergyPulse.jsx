import {
  Zap,
} from "lucide-react";

import { roomData as defaultRoomData } from "../../data/energyData";

function Metric({ title, value }) {
  return (
    <div className="metric-card">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

function EnergyPulse({
  data = defaultRoomData,
}) {
  const currentPower = data.reduce(
    (sum, room) => sum + room.currentPower,
    0
  );

  const todayEnergy = data.reduce(
    (sum, room) => sum + room.todayEnergy,
    0
  );

  const activeRooms = data.filter(
    (room) => room.currentPower > 0
  ).length;

  return (
    <div className="energy-pulse-module">

      {/* HEADER */}

      <div className="feature-header">

        <div>

          <span className="feature-eyebrow">
            MODULE 01
          </span>

          <h1>EnergyPulse</h1>

          <p>
            Real-time and simulated energy monitoring across
            rooms and devices.
          </p>

        </div>

        <Zap size={28} />

      </div>


      {/* SUMMARY METRICS */}

      <div className="feature-cards">

        <Metric
          title="Current Power"
          value={`${currentPower.toFixed(2)} kW`}
        />

        <Metric
          title="Today's Energy"
          value={`${todayEnergy.toFixed(1)} kWh`}
        />

        <Metric
          title="Active Rooms"
          value={`${activeRooms} / ${data.length}`}
        />

        <Metric
          title="Sensor Status"
          value="Online"
        />

      </div>


      {/* LIVE SENSOR FEED */}

      <section className="panel">

        <div className="panel-header">

          <div>

            <h2>Live Sensor Feed</h2>

            <p>
              Simulated IoT readings
            </p>

          </div>

          <span className="live-pill">
            ● LIVE
          </span>

        </div>


        <div className="sensor-grid">

          {data.slice(0, 6).map((room) => (

            <div
              className="sensor-card"
              key={room.id}
            >

              <span>
                ROOM {room.id}
              </span>

              <strong>
                {room.currentPower.toFixed(2)} kW
              </strong>

              <small>
                {room.voltage.toFixed(1)} V ·{" "}
                {room.frequency} Hz
              </small>

              <div className="sensor-line"></div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default EnergyPulse;