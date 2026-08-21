import { useEffect, useState } from "react";

import {
  AlertTriangle,
  ChevronRight,
  Lightbulb,
  ShieldAlert,
} from "lucide-react";

import { anomalyData } from "../../data/energyData";

function Metric({ title, value }) {
  return (
    <div className="metric-card">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

function LogicStep({ title, value }) {
  return (
    <div className="logic-step">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

function AnomalyGuard({
  data = anomalyData,
}) {
  const [selectedAnomaly, setSelectedAnomaly] = useState(data[0]);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

    useEffect(() => {
    if (!selectedAnomaly) return;

    const analyzeAnomaly = async () => {
      try {
        setLoading(true);
        setApiError(null);

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/anomaly/detect`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              current: selectedAnomaly.current,
              expected: selectedAnomaly.expected,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to analyze anomaly");
        }

        const result = await response.json();

        setAnalysis(result);
      } catch (error) {
        console.error("AnomalyGuard API error:", error);
        setApiError("Unable to connect to the detection engine.");
      } finally {
        setLoading(false);
      }
    };

    analyzeAnomaly();
  }, [selectedAnomaly]);

  const highestRisk = Math.max(
    ...data.map((item) => item.score)
  );

  const highestDeviation = Math.max(
    ...data.map((item) => item.deviation)
  );

  return (
    <div className="anomaly-guard-module">

      {/* HEADER */}

      <div className="feature-header">

        <div>
          <span className="feature-eyebrow">
            INTELLIGENT DETECTION
          </span>

          <h1>AnomalyGuard</h1>

          <p>
            Detect unusual energy consumption using historical
            and peer baselines.
          </p>
        </div>

        <ShieldAlert size={28} />

      </div>


      {/* SUMMARY METRICS */}

      <div className="feature-cards">

        <Metric
          title="Active Anomalies"
          value={`${data.length}`}
        />

        <Metric
          title="Highest Risk"
          value={`${highestRisk} / 100`}
        />

        <Metric
          title="Peak Deviation"
          value={`+${highestDeviation}%`}
        />

        <Metric
          title="Detection Engine"
          value="ACTIVE"
        />

      </div>


      {/* MAIN ANOMALY WORKSPACE */}

      <div className="anomaly-layout">

        {/* LEFT: ANOMALY LIST */}

        <section className="panel anomaly-main">

          <div className="panel-header">

            <div>
              <h2>Detected Anomalies</h2>

              <p>
                Real-time comparison against room consumption
                baselines
              </p>
            </div>

            <span className="alert-count">
              {data.length}
            </span>

          </div>


          <div className="critical-banner">

            <ShieldAlert size={22} />

            <div>

              <strong>
                {selectedAnomaly.room === "Common Area"
                  ? selectedAnomaly.room
                  : `Room ${selectedAnomaly.room}`}{" "}
                — {selectedAnomaly.severity} anomaly
              </strong>

              <span>
                Consumption is {selectedAnomaly.deviation}%
                above the expected baseline.
              </span>

            </div>

          </div>


          <div className="anomaly-list">

            {data.map((item) => {

              const isSelected =
                selectedAnomaly.room === item.room;

              return (

                <div
                  key={item.room}
                  className="alert-item"
                  onClick={() =>
                    setSelectedAnomaly(item)
                  }
                  style={{
                    cursor: "pointer",

                    border: isSelected
                      ? "1px solid rgba(139, 92, 246, 0.55)"
                      : undefined,

                    background: isSelected
                      ? "rgba(139, 92, 246, 0.06)"
                      : undefined,
                  }}
                >

                  <div
                    className={`alert-icon ${
                      item.severity === "Critical"
                        ? "critical"
                        : "warning"
                    }`}
                  >

                    {item.severity === "Critical" ? (
                      <ShieldAlert size={17} />
                    ) : (
                      <AlertTriangle size={17} />
                    )}

                  </div>


                  <div className="alert-content">

                    <strong>
                      {item.room === "Common Area"
                        ? item.room
                        : `Room ${item.room}`}
                    </strong>

                    <span>
                      {item.reason}
                    </span>

                  </div>


                  <div
                    style={{
                      marginLeft: "auto",
                      textAlign: "right",
                    }}
                  >

                    <strong
                      style={{
                        color: "#ff6b7a",
                        fontSize: "15px",
                      }}
                    >
                      +{item.deviation}%
                    </strong>

                    <span
                      style={{
                        display: "block",
                        fontSize: "11px",
                        color: "#71798a",
                        marginTop: "2px",
                      }}
                    >
                      deviation
                    </span>

                  </div>

                </div>

              );
            })}

          </div>

        </section>


        {/* RIGHT: SELECTED ANOMALY */}

        <section className="panel">

          <div className="panel-header">

            <div>

              <h2>Risk Analysis</h2>

              <p>
                Selected location:{" "}
                {selectedAnomaly.room === "Common Area"
                  ? selectedAnomaly.room
                  : `Room ${selectedAnomaly.room}`}
              </p>

            </div>

           <span className="live-pill">
              ● {loading ? "ANALYZING" : "LIVE"}
            </span>

          </div>
          {apiError && (
  <div
    style={{
      marginTop: "10px",
      padding: "10px 12px",
      borderRadius: "8px",
      background: "rgba(255, 82, 102, 0.08)",
      color: "#ff6b7a",
      fontSize: "12px",
    }}
  >
    {apiError}
  </div>
)}


          {/* RISK SCORE */}

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "22px 0",
            }}
          >

            <div
              style={{
                width: "150px",
                height: "150px",
                borderRadius: "50%",
                border:
                  "8px solid rgba(255, 82, 102, 0.18)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                boxShadow:
                  "0 0 35px rgba(255, 82, 102, 0.08)",
              }}
            >

              <strong
                style={{
                  fontSize: "42px",
                  lineHeight: "1",
                  color: "#ff6b7a",
                }}
              >
                {analysis?.score ?? selectedAnomaly.score}
              </strong>

              <span
                style={{
                  marginTop: "8px",
                  fontSize: "11px",
                  letterSpacing: "0.12em",
                  color: "#71798a",
                }}
              >
                RISK SCORE
              </span>

            </div>

          </div>


          {/* LOAD COMPARISON */}

          <div
            className="anomaly-metrics"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
            }}
          >

            <Metric
              title="Current Load"
             value={`${analysis?.current ?? selectedAnomaly.current} kW`}
            />

            <Metric
              title="Expected Load"
             value={`${analysis?.expected ?? selectedAnomaly.expected} kW`}
            />

            <Metric
              title="Deviation"
              value={`+${analysis?.deviation ?? selectedAnomaly.deviation}%`}
            />

            <Metric
              title="Confidence"
              value={`${analysis?.score ?? selectedAnomaly.score}%`}
            />

          </div>


          {/* DETECTION LOGIC */}

          <div className="explanation-box">

            <div className="eyebrow">
              DETECTION ANALYSIS
            </div>

            <h3>
              {selectedAnomaly.reason}
            </h3>

            <p>
              WattWise compares the current power draw against
              the expected baseline for the location. A
              significant deviation increases the anomaly score
              and triggers an operational alert.
            </p>

          </div>


          <div style={{ marginTop: "18px" }}>

            <LogicStep
              title="Current consumption"
             value={`${analysis?.current ?? selectedAnomaly.current} kW`}
            />

            <LogicStep
              title="Expected baseline"
              value={`${analysis?.expected ?? selectedAnomaly.expected} kW`}
            />

            <LogicStep
              title="Baseline deviation"
              value={`+${analysis?.deviation ?? selectedAnomaly.deviation}%`}
            />

            <LogicStep
              title="Anomaly confidence"
              value={`${analysis?.score ?? selectedAnomaly.score}%`}
            />

          </div>

        </section>

      </div>


      {/* RECOMMENDED ACTION */}

      <section
        className="panel"
        style={{ marginTop: "20px" }}
      >

        <div className="panel-header">

          <div>

            <h2>Recommended Action</h2>

            <p>
              Suggested operational response from WattWise
            </p>

          </div>

        </div>


        <div
          className="recommendation-card"
          style={{
            marginTop: "0",
          }}
        >

          <div className="recommendation-icon">
            <Lightbulb size={21} />
          </div>


          <div className="recommendation-content">

            <span className="recommendation-priority">
              HIGH PRIORITY
            </span>

            <h3>
              {selectedAnomaly.reason}
            </h3>

            <span className="recommendation-location">

              {selectedAnomaly.room === "Common Area"
                ? selectedAnomaly.room
                : `Room ${selectedAnomaly.room}`}

            </span>

            <p>
              WattWise recommends investigating the detected
              condition and reducing unnecessary consumption
              until the load returns toward the expected
              baseline.
            </p>

          </div>


          <button
            className="view-all"
            onClick={() =>
              alert(
                `Investigation assigned to ${selectedAnomaly.room}`
              )
            }
            style={{
              border:
                "1px solid rgba(139, 92, 246, 0.35)",

              background:
                "rgba(139, 92, 246, 0.08)",

              color: "#b9a4ff",

              padding: "10px 14px",

              borderRadius: "10px",

              cursor: "pointer",

              whiteSpace: "nowrap",
            }}
          >

            Investigate

            <ChevronRight size={15} />

          </button>

        </div>

      </section>

    </div>
  );
}

export default AnomalyGuard;