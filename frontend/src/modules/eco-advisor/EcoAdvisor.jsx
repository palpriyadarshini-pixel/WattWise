import React, { useEffect, useState } from "react";
import { Brain, Lightbulb } from "lucide-react";
import {
  recommendations as defaultRecommendations,
  anomalyData as defaultAnomalyData,
  leaderboard as defaultLeaderboard,
} from "../../data/energyData";

function Metric({ title, value }) {
  return (
    <div className="metric-card">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

function EcoAdvisor({
  recommendations = defaultRecommendations,
  anomalyData = defaultAnomalyData,
  leaderboard = defaultLeaderboard,
}) {
  const [applied, setApplied] = useState([]);
  const [apiRecommendations, setApiRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      setApiError("");

      const response = await fetch(
        "http://localhost:5000/api/recommendations",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            consumption: 18.43,
            acUsage: 1.82,
            lightingUsage: 0.18,
            applianceUsage: 1.14,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Recommendation API failed");
      }

      const result = await response.json();

      setApiRecommendations(result.recommendations || []);
    } catch (error) {
      console.error("EcoAdvisor API error:", error);

      setApiError(
        "Unable to connect to the recommendation engine. Using demo recommendations."
  );

  setApiRecommendations(null);
  
    } finally {
      setLoading(false);
    }
  };

  fetchRecommendations();
}, []);

  const sourceRecommendations =
  apiRecommendations ?? recommendations;

const advisorRecommendations =
  sourceRecommendations.map((item, index) => ({
    id: item.id ?? `api-${index}`,
    title:
      item.title ??
      item.category ??
      "Energy Recommendation",
    location:
      item.location ??
      "WattWise Energy System",
    action:
      item.action ??
      item.recommendation ??
      "Monitor and optimize energy consumption.",
    saving: Number(item.saving ?? 0),
    priority: String(
      item.priority ?? "MEDIUM"
    ).toUpperCase(),
    detail:
      item.action ??
      item.recommendation ??
      "Monitor and optimize energy consumption.",
    impact:
      String(item.priority ?? "medium").toUpperCase() ===
      "HIGH"
        ? "High"
        : "Medium",
  }));

  const totalSavings = advisorRecommendations.reduce(
    (sum, item) => sum + item.saving,
    0
  );

  const appliedSavings = advisorRecommendations
    .filter((item) => applied.includes(item.id))
    .reduce((sum, item) => sum + item.saving, 0);

  const toggleRecommendation = (id) => {
    setApplied((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const energyScore =
    leaderboard.find((item) => item.room === "312")?.score ?? 0;

  const progress =
    totalSavings > 0
      ? (appliedSavings / totalSavings) * 100
      : 0;

  return (
    <div className="eco-advisor-module">

      {/* HEADER */}

      <div className="feature-header">

        <div>

          <span className="feature-eyebrow">
            OPTIMIZATION ENGINE
          </span>

          <h1>EcoAdvisor</h1>

          <p>
            Turn energy data into practical, measurable saving
            recommendations.
          </p>

        </div>

        <Brain size={28} />

      </div>


      {/* SUMMARY */}

      <div className="feature-cards">

        <Metric
          title="Active Recommendations"
          value={`${advisorRecommendations.length}`}
        />

        <Metric
          title="Potential Savings"
          value={`₹${totalSavings.toLocaleString("en-IN")}`}
        />

        <Metric
          title="Savings Applied"
          value={`₹${appliedSavings.toLocaleString("en-IN")}`}
        />

        <Metric
          title="Energy Score"
          value={`${energyScore} / 100`}
        />

      </div>


      {/* OPTIMIZATION STATUS */}

      <section
        className="panel"
        style={{ marginBottom: "20px" }}
      >

        <div className="panel-header">

          <div>

            <h2>Optimization Opportunity</h2>

            <p>
              WattWise converts detected consumption patterns
              into actionable interventions.
            </p>

          </div>

          <span className="module-status">
            <span></span>
            {loading ? "Analyzing..." : "Engine Active"}
          </span>

        </div>


        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "12px",
            marginTop: "14px",
          }}
        >

          <div className="logic-step">

            <span>Detected issue</span>

            <strong>
              {anomalyData.length} anomalies
            </strong>

          </div>


          <div className="logic-step">

            <span>
              Optimization opportunities
            </span>

            <strong>
              {advisorRecommendations.length} actions
            </strong>

          </div>
          {apiError && (
  <div
    style={{
      marginTop: "10px",
      padding: "10px 12px",
      borderRadius: "8px",
      background: "rgba(255, 82, 102, 0.08)",
      border:
        "1px solid rgba(255, 82, 102, 0.15)",
      color: "#ff6b7a",
      fontSize: "12px",
    }}
  >
    {apiError}
  </div>
)}


          <div className="logic-step">

            <span>
              Potential monthly impact
            </span>

            <strong>
              ₹{totalSavings.toLocaleString("en-IN")}
            </strong>

          </div>

        </div>

      </section>


      {/* RECOMMENDATIONS */}

      <div className="recommendation-list">

        {advisorRecommendations.map((item) => {

          const isApplied =
            applied.includes(item.id);

          return (

            <div
              key={item.id}
              className="recommendation-card"
              style={{
                opacity: isApplied ? 0.72 : 1,
                border: isApplied
                  ? "1px solid rgba(104,224,163,0.25)"
                  : undefined,
              }}
            >

              <div className="recommendation-icon">

                <Lightbulb size={21} />

              </div>


              <div className="recommendation-content">

                <span className="recommendation-priority">

                  {isApplied
                    ? "APPLIED"
                    : item.priority}

                </span>

                <h3>{item.title}</h3>

                <span className="recommendation-location">
                  {item.location}
                </span>

                <p>{item.detail}</p>

              </div>


              <div className="recommendation-saving">

                <span>
                  Potential saving
                </span>

                <strong>
                  ₹{item.saving.toLocaleString("en-IN")}
                </strong>

                <small>
                  /month
                </small>


                <button
                  onClick={() =>
                    toggleRecommendation(item.id)
                  }
                  style={{
                    marginTop: "12px",
                    padding: "9px 14px",
                    borderRadius: "9px",
                    border:
                      "1px solid rgba(139,92,246,0.35)",
                    background: isApplied
                      ? "rgba(104,224,163,0.12)"
                      : "rgba(124,92,255,0.12)",
                    color: isApplied
                      ? "#68e0a3"
                      : "#b9a4ff",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >

                  {isApplied
                    ? "✓ Applied"
                    : "Apply Recommendation"}

                </button>

              </div>

            </div>
          );
        })}

      </div>


      {/* IMPLEMENTED SAVINGS */}

      <section
        className="panel"
        style={{ marginTop: "20px" }}
      >

        <div className="panel-header">

          <div>

            <h2>
              Optimization Progress
            </h2>

            <p>
              Estimated savings from recommendations
              marked as applied.
            </p>

          </div>

          <strong
            style={{
              color: "#68e0a3",
              fontSize: "24px",
            }}
          >
            ₹{appliedSavings.toLocaleString("en-IN")}
          </strong>

        </div>


        <div
          style={{
            height: "8px",
            background:
              "rgba(255,255,255,0.06)",
            borderRadius: "20px",
            overflow: "hidden",
            marginTop: "14px",
          }}
        >

          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              borderRadius: "20px",
              background:
                "linear-gradient(90deg, #68e0a3, #8b5cf6)",
              transition: "width 0.3s ease",
            }}
          />

        </div>


        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "8px",
            fontSize: "12px",
            color: "#626b7d",
          }}
        >

          <span>
            {applied.length} of{" "}
            {advisorRecommendations.length}{" "}
            recommendations applied
          </span>

          <span>
            ₹{totalSavings.toLocaleString("en-IN")} available
          </span>

        </div>

      </section>

    </div>
  );
}

export default EcoAdvisor;