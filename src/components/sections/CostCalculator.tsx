"use client";
import { useState } from "react";
import { Calculator, ArrowRight } from "lucide-react";
import Link from "next/link";

const projectTypes = [
  { id: "residential-apt", label: "Residential Apartment", baseRate: 1800 },
  { id: "residential-villa", label: "Independent Villa", baseRate: 2500 },
  { id: "commercial-office", label: "Commercial Office", baseRate: 2200 },
  { id: "commercial-retail", label: "Retail Space", baseRate: 2000 },
  { id: "industrial", label: "Industrial Facility", baseRate: 1500 },
];

const qualityOptions = [
  { id: "standard", label: "Standard", multiplier: 1.0 },
  { id: "premium", label: "Premium", multiplier: 1.35 },
  { id: "luxury", label: "Luxury", multiplier: 1.75 },
];

const locationOptions = [
  { id: "hyderabad-core", label: "Hyderabad Core", multiplier: 1.1 },
  { id: "hyderabad-suburb", label: "Hyderabad Suburb", multiplier: 1.0 },
  { id: "other-city", label: "Other City", multiplier: 0.9 },
];

export default function CostCalculator() {
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [quality, setQuality] = useState(qualityOptions[0]);
  const [location, setLocation] = useState(locationOptions[0]);
  const [area, setArea] = useState(1000);
  const [floors, setFloors] = useState(1);

  const estimate = Math.round(
    projectType.baseRate * quality.multiplier * location.multiplier * area * floors
  );
  const minEstimate = Math.round(estimate * 0.9);
  const maxEstimate = Math.round(estimate * 1.15);

  const formatINR = (n: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  return (
    <section
      id="calculator"
      className="cad-grid"
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid var(--border-color)",
        position: "relative",
        padding: "120px 0"
      }}
    >
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>
            Cost Estimator
          </div>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: "900",
              lineHeight: "1.2",
              marginBottom: "16px",
              fontFamily: "Playfair Display, serif",
              color: "var(--white)"
            }}
          >
            Construction <span className="text-gold-gradient">Cost Estimator</span>
          </h2>
          <div className="divider-gold-center" />
          <p style={{ color: "var(--slate-gray)", fontSize: "15px", maxWidth: "480px", margin: "0 auto" }}>
            Generate a preliminary financial estimate for your civil or commercial build in Hyderabad.
          </p>
        </div>

        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "32px",
          }}
        >
          {/* Input Panel */}
          <div
            style={{
              background: "var(--navy)",
              border: "1px solid var(--border-color)",
              borderRadius: "4px",
              padding: "36px",
              boxShadow: "0 10px 30px rgba(15, 81, 50, 0.02)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "28px" }}>
              <Calculator size={20} color="var(--gold)" />
              <h3 style={{ color: "var(--white)", fontSize: "18px", fontWeight: "700", fontFamily: "Playfair Display, serif" }}>
                Select Parameters
              </h3>
            </div>

            {/* Project Type */}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ color: "var(--slate-gray)", fontSize: "11px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "10px", fontWeight: "700" }}>
                PROJECT CATEGORY
              </label>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {projectTypes.map((pt) => (
                  <button
                    key={pt.id}
                    onClick={() => setProjectType(pt)}
                    style={{
                      padding: "12px 16px",
                      borderRadius: "2px",
                      border: projectType.id === pt.id ? "1px solid var(--gold)" : "1px solid var(--border-color)",
                      background: projectType.id === pt.id ? "rgba(15, 81, 50, 0.05)" : "#FFFFFF",
                      color: projectType.id === pt.id ? "var(--gold)" : "var(--slate-gray)",
                      cursor: "pointer",
                      fontSize: "14px",
                      textAlign: "left",
                      fontWeight: "600",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {pt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Area */}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ color: "var(--slate-gray)", fontSize: "11px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "8px", fontWeight: "700" }}>
                BUILT-UP AREA (SQ.FT): <span style={{ color: "var(--gold)", fontWeight: "700" }}>{area.toLocaleString()}</span>
              </label>
              <input
                type="range"
                min="500"
                max="50000"
                step="500"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                style={{ width: "100%", accentColor: "var(--gold)", cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", color: "var(--slate-gray)", fontSize: "11px", marginTop: "4px" }}>
                <span>500 sq.ft</span><span>50,000 sq.ft</span>
              </div>
            </div>

            {/* Floors */}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ color: "var(--slate-gray)", fontSize: "11px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "8px", fontWeight: "700" }}>
                NUMBER OF FLOORS: <span style={{ color: "var(--gold)", fontWeight: "700" }}>{floors}</span>
              </label>
              <input
                type="range"
                min="1"
                max="20"
                value={floors}
                onChange={(e) => setFloors(Number(e.target.value))}
                style={{ width: "100%", accentColor: "var(--gold)", cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", color: "var(--slate-gray)", fontSize: "11px", marginTop: "4px" }}>
                <span>1 Floor</span><span>20 Floors</span>
              </div>
            </div>

            {/* Quality */}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ color: "var(--slate-gray)", fontSize: "11px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "10px", fontWeight: "700" }}>
                SPECIFICATION LEVEL
              </label>
              <div style={{ display: "flex", gap: "8px" }}>
                {qualityOptions.map((q) => (
                  <button
                    key={q.id}
                    onClick={() => setQuality(q)}
                    style={{
                      flex: 1,
                      padding: "12px",
                      borderRadius: "2px",
                      border: quality.id === q.id ? "1px solid var(--gold)" : "1px solid var(--border-color)",
                      background: quality.id === q.id ? "rgba(15, 81, 50, 0.05)" : "#FFFFFF",
                      color: quality.id === q.id ? "var(--gold)" : "var(--slate-gray)",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontFamily: "Space Grotesk, sans-serif",
                      fontWeight: "700",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <label style={{ color: "var(--slate-gray)", fontSize: "11px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "10px", fontWeight: "700" }}>
                LOCATION AREA
              </label>
              <div style={{ display: "flex", gap: "8px" }}>
                {locationOptions.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => setLocation(loc)}
                    style={{
                      flex: 1,
                      padding: "10px",
                      borderRadius: "2px",
                      border: location.id === loc.id ? "1px solid var(--gold)" : "1px solid var(--border-color)",
                      background: location.id === loc.id ? "rgba(15, 81, 50, 0.05)" : "#FFFFFF",
                      color: location.id === loc.id ? "var(--gold)" : "var(--slate-gray)",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: "600",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {loc.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result Panel */}
          <div
            style={{
              background: "var(--navy)",
              border: "1px solid var(--border-color)",
              borderRadius: "4px",
              padding: "36px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 10px 30px rgba(15, 81, 50, 0.02)"
            }}
          >
            <div style={{ textAlign: "center", marginTop: "24px" }}>
              <p style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "16px", fontWeight: "700" }}>
                Estimated Cost Range
              </p>

              <div>
                <div
                  style={{
                    fontSize: "clamp(2rem, 4vw, 3rem)",
                    fontWeight: "800",
                    color: "var(--gold)",
                    fontFamily: "Space Grotesk, sans-serif",
                    lineHeight: 1.1,
                    marginBottom: "8px",
                  }}
                >
                  {formatINR(estimate)}
                </div>
                <div style={{ color: "var(--slate-gray)", fontSize: "13px" }}>
                  Estimated Range: {formatINR(minEstimate)} – {formatINR(maxEstimate)}
                </div>
              </div>
            </div>

            {/* Breakdown Table */}
            <div
              style={{
                background: "rgba(15, 81, 50, 0.02)",
                border: "1px solid var(--border-color)",
                borderRadius: "4px",
                padding: "24px",
                margin: "32px 0 24px",
              }}
            >
              {[
                { label: "Construction Type", value: projectType.label },
                { label: "Total Built Area", value: `${(area * floors).toLocaleString()} sq.ft` },
                { label: "Material Level", value: quality.label },
                { label: "Est. Rate per sq.ft", value: `₹${Math.round(projectType.baseRate * quality.multiplier * location.multiplier).toLocaleString()}` },
              ].map((row, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px 0",
                    borderBottom: i < 3 ? "1px solid var(--border-color)" : "none",
                  }}
                >
                  <span style={{ color: "var(--slate-gray)", fontSize: "13px" }}>{row.label}</span>
                  <span style={{ color: "var(--white)", fontSize: "13px", fontWeight: "700", fontFamily: "Space Grotesk, sans-serif" }}>{row.value}</span>
                </div>
              ))}
            </div>

            <div>
              <p
                style={{
                  color: "var(--slate-gray)",
                  fontSize: "11px",
                  marginBottom: "24px",
                  lineHeight: "1.6",
                }}
              >
                * Estimates are calculated on baseline structural and civil material curves. Contact Sumadha engineers for custom structural framing and layout quotes.
              </p>

              <Link
                href="/contact"
                className="btn-primary"
                style={{ justifyContent: "center", width: "100%", boxSizing: "border-box" }}
              >
                Request Detailed Quote <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
