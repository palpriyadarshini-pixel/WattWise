import {
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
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
  data: initialData = defaultRoomData,
}) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    const fetchEnergyData = async () => {
      try {
        setLoading(true);
        setApiError(null);

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/energy`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch energy data");
        }

        const result = await response.json();

        if (result.success && Array.isArray(result.rooms)) {
          setData(result.rooms);
        } else {
          throw new Error("Invalid energy data received");
        }
      } catch (error) {
        console.error("EnergyPulse API error:", error);

        setApiError(
          "Unable to connect to the energy monitoring engine."
        );

        // Keep simulated frontend data as fallback
        setData(initialData);
      } finally {
        setLoading(false);
      }
    };

    fetchEnergyData();
  }, [initialData]);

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
  value={
    loading
      ? "Connecting..."
      : apiError
      ? "Offline"
      : "Online"
  }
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
            ●{" "}
            {loading
              ? "CONNECTING"
              : apiError
              ? "OFFLINE"
              : "LIVE"}
          </span>

        </div>

        {apiError && (
  <div
    style={{
      marginTop: "10px",
      padding: "10px 12px",
      borderRadius: "8px",
      background: "rgba(255, 82, 102, 0.08)",
      border: "1px solid rgba(255, 82, 102, 0.15)",
      color: "#ff6b7a",
      fontSize: "12px",
    }}
  >
    {apiError}
  </div>
)}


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