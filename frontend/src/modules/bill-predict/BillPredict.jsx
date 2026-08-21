import { useEffect, useState } from "react";
import {
  CircleDollarSign,
  Lightbulb,
} from "lucide-react";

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

export default function BillPredict({
  currentUsage = 18430,
  currentBill = 48620,
  previousBill = 49120,
  projectedBill = 53840,
  tariff = 6.72,
}) {
  const [savingTarget, setSavingTarget] = useState(10);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
  const predictBill = async () => {
    try {
      setLoading(true);
      setApiError(null);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/bill/predict`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            monthlyConsumption: currentUsage,
            rate: tariff,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to predict bill");
      }

      const result = await response.json();

      setForecast(result);
    } catch (error) {
      console.error("BillPredict API error:", error);
      setApiError("Unable to connect to the bill prediction engine.");
    } finally {
      setLoading(false);
    }
  };

  predictBill();
}, [currentUsage, tariff]);

const finalProjectedBill =
  forecast?.estimatedBill ?? projectedBill;

const projectedIncrease =
  ((finalProjectedBill - previousBill) / previousBill) * 100;
  
 const estimatedSavings = Math.round(
  finalProjectedBill * (savingTarget / 100)
);

  const optimizedBill = finalProjectedBill - estimatedSavings;

  const tariffRate = currentBill / currentUsage;

  return (
    <div className="bill-predict-module">

      {/* HEADER */}

      <div className="feature-header">
        <div>
          <span className="feature-eyebrow">
            PREDICTIVE COST INTELLIGENCE
          </span>

          <h1>BillPredict</h1>

          <p>
            Forecast electricity costs before the bill arrives
            and quantify the financial impact of energy savings.
          </p>
        </div>

        <CircleDollarSign size={28} />
      </div>


      {/* KPI SUMMARY */}

      <div className="feature-cards">

        <Metric
          title="Current Bill"
          value={`₹${currentBill.toLocaleString("en-IN")}`}
        />

        <Metric
          title="Projected Bill"
          value={`₹${finalProjectedBill.toLocaleString("en-IN")}`}
        />

        <Metric
          title="Previous Month"
          value={`₹${previousBill.toLocaleString("en-IN")}`}
        />

        <Metric
          title="Potential Saving"
          value={`₹${estimatedSavings.toLocaleString("en-IN")}`}
        />

      </div>


      {/* MAIN PROJECTION */}

      <section className="panel projection-panel">

        <div className="panel-header">

          <div>
            <h2>Monthly Cost Projection</h2>

            <p>
              Forecast based on current consumption trajectory
            </p>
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

         <span className="module-status">
            <span></span>
            {loading ? "Calculating..." : "Forecast Active"}
          </span>

        </div>


        <div className="projection-number">
          ₹{finalProjectedBill.toLocaleString("en-IN")}
        </div>


        <div
          style={{
            marginTop: "14px",
            height: "12px",
            borderRadius: "20px",
            background: "rgba(255,255,255,0.06)",
            overflow: "hidden",
          }}
        >

          <div
            style={{
              width: "86%",
              height: "100%",
              borderRadius: "20px",
              background:
                "linear-gradient(90deg, #7c5cff, #a98cff)",
            }}
          />

        </div>


        <div className="projection-meta">

          <span>
            Current usage:{" "}
            {currentUsage.toLocaleString("en-IN")} kWh
          </span>

          <span>
            Projected increase:{" "}
            {projectedIncrease >= 0 ? "+" : ""}
            {projectedIncrease.toFixed(1)}%
          </span>

        </div>

      </section>


      {/* COST INTELLIGENCE */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginTop: "20px",
        }}
      >

        {/* COST BREAKDOWN */}

        <section className="panel">

          <div className="panel-header">

            <div>
              <h2>Cost Breakdown</h2>

              <p>
                Estimated contribution to the current bill
              </p>
            </div>

          </div>


          <LogicStep
            title="Energy consumption"
            value={`${currentUsage.toLocaleString("en-IN")} kWh`}
          />

          <LogicStep
            title="Effective tariff"
            value={`₹${tariffRate.toFixed(2)} / kWh`}
          />

          <LogicStep
            title="Current bill"
            value={`₹${currentBill.toLocaleString("en-IN")}`}
          />

          <LogicStep
            title="Forecast bill"
            value={`₹${finalProjectedBill.toLocaleString("en-IN")}`}
          />

          <LogicStep
            title="Expected increase"
            value={`${
              projectedIncrease >= 0 ? "+" : ""
            }${projectedIncrease.toFixed(1)}%`}
          />

        </section>


        {/* WHAT-IF CALCULATOR */}

        <section className="panel">

          <div className="panel-header">

            <div>
              <h2>What-If Savings</h2>

              <p>
                Estimate the financial impact of reducing consumption
              </p>
            </div>

          </div>


          <div
            style={{
              marginTop: "10px",
              padding: "18px",
              borderRadius: "14px",
              background: "rgba(139, 92, 246, 0.06)",
              border:
                "1px solid rgba(139, 92, 246, 0.18)",
            }}
          >

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "14px",
              }}
            >

              <span
                style={{
                  color: "#8992a5",
                  fontSize: "13px",
                }}
              >
                Reduce consumption by
              </span>

              <strong
                style={{
                  fontSize: "24px",
                  color: "#b9a4ff",
                }}
              >
                {savingTarget}%
              </strong>

            </div>


            <input
              type="range"
              min="5"
              max="30"
              step="5"
              value={savingTarget}
              onChange={(e) =>
                setSavingTarget(Number(e.target.value))
              }
              style={{
                width: "100%",
                accentColor: "#8b5cf6",
                cursor: "pointer",
              }}
            />


            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "8px",
                fontSize: "11px",
                color: "#626b7d",
              }}
            >
              <span>5%</span>
              <span>15%</span>
              <span>30%</span>
            </div>

          </div>


          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
              marginTop: "14px",
            }}
          >

            <Metric
              title="Estimated Saving"
              value={`₹${estimatedSavings.toLocaleString(
                "en-IN"
              )}`}
            />

            <Metric
              title="Optimized Bill"
              value={`₹${optimizedBill.toLocaleString(
                "en-IN"
              )}`}
            />

          </div>

        </section>

      </div>


      {/* FORECAST INSIGHT */}

      <section
        className="panel"
        style={{ marginTop: "20px" }}
      >

        <div className="panel-header">

          <div>
            <h2>Forecast Insight</h2>

            <p>
              What WattWise expects if current behavior continues
            </p>
          </div>

          <span className="status-badge warning">
            WATCH
          </span>

        </div>


        <div className="recommendation-card">

          <div className="recommendation-icon">
            <Lightbulb size={21} />
          </div>


          <div className="recommendation-content">

            <span className="recommendation-priority">
              COST ALERT
            </span>

            <h3>
              Month-end bill may exceed ₹53,000
            </h3>

            <span className="recommendation-location">
              Hostel Residence
            </span>

            <p>
              Current consumption is trending above the
              previous month's trajectory. A {savingTarget}%
              reduction in energy use could reduce the
              projected bill to{" "}
              <strong>
                ₹{optimizedBill.toLocaleString("en-IN")}
              </strong>.
            </p>

          </div>


          <div className="recommendation-saving">

            <span>Potential saving</span>

            <strong>
              ₹{estimatedSavings.toLocaleString("en-IN")}
            </strong>

            <small>
              this month
            </small>

          </div>

        </div>

      </section>


      {/* FORECAST CONFIDENCE */}

      <section
        className="panel"
        style={{ marginTop: "20px" }}
      >

        <div className="panel-header">

          <div>
            <h2>Forecast Confidence</h2>

            <p>
              Confidence is based on simulated historical
              consumption data and the current usage trajectory.
            </p>
          </div>

          <strong
            style={{
              fontSize: "28px",
              color: "#68e0a3",
            }}
          >
            91%
          </strong>

        </div>


        <div
          style={{
            height: "8px",
            background: "rgba(255,255,255,0.06)",
            borderRadius: "20px",
            overflow: "hidden",
            marginTop: "12px",
          }}
        >

          <div
            style={{
              width: "91%",
              height: "100%",
              borderRadius: "20px",
              background: "#68e0a3",
            }}
          />

        </div>

      </section>

    </div>
  );
}