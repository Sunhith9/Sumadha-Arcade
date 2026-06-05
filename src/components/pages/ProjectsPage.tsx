"use client";
import { useState } from "react";
import { Search, MapPin, Calendar, Layers, AlertCircle } from "lucide-react";

const categories = ["All", "Residential", "Commercial", "Industrial", "Infrastructure"];

const allProjects = [
  { id: "1", title: "Skyline Residences", category: "Residential", location: "B.N Reddy Nagar", year: "2024", area: "85,000 sq.ft", status: "Completed", color: "#C5A85C", desc: "Luxury 48-unit residential apartment towers with automated smart home systems." },
  { id: "2", title: "Tech Hub Corporate Center", category: "Commercial", location: "HITEC City", year: "2023", area: "2,40,000 sq.ft", status: "Completed", color: "#4A9EFF", desc: "Grade-A 12-floor commercial corporate headquarters featuring advanced LEED sustainability compliance." },
  { id: "3", title: "Green Valley Villas", category: "Residential", location: "Gachibowli", year: "2024", area: "1,20,000 sq.ft", status: "Completed", color: "#A8D8A8", desc: "Exclusive gated development featuring 32 independent luxury villas with landscaped courtyards." },
  { id: "4", title: "Industrial Manufacturing Plant", category: "Industrial", location: "Patancheru", year: "2023", area: "4,50,000 sq.ft", status: "Completed", color: "#FF6B6B", desc: "Heavy-duty manufacturing complex with pre-engineered steel frames and high-capacity MEP utilities." },
  { id: "5", title: "Metro Station Complex", category: "Infrastructure", location: "Ameerpet", year: "2022", area: "3,20,000 sq.ft", status: "Completed", color: "#4ECDC4", desc: "Reinforced concrete transit infrastructure built to strict transit safety codes." },
  { id: "6", title: "Horizon Shopping Mall", category: "Commercial", location: "Kukatpally", year: "2023", area: "5,00,000 sq.ft", status: "Completed", color: "#DDA0DD", desc: "Multilevel commercial retail center with post-tensioned slabs and premium glass facades." },
  { id: "7", title: "Riverside Apartments", category: "Residential", location: "Manikonda", year: "2024", area: "1,80,000 sq.ft", status: "Ongoing", color: "#C5A85C", desc: "Luxury 120-unit apartment complex with river views and world-class structural amenities." },
  { id: "8", title: "Corporate HQ Tower", category: "Commercial", location: "Madhapur", year: "2025", area: "3,00,000 sq.ft", status: "Ongoing", color: "#FFB347", desc: "25-floor corporate headquarters with structural LEED gold certification." },
  { id: "9", title: "Outer Ring Road Widening", category: "Infrastructure", location: "ORR Hyderabad", year: "2023", area: "12 km stretch", status: "Completed", color: "#4ECDC4", desc: "Critical road widening and service road laying project improving connectivity." },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = allProjects
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .filter((p) => !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ background: "var(--navy-dark)", minHeight: "100vh", color: "var(--white)" }}>
      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg, var(--navy-dark), var(--navy))", padding: "160px 0 100px", position: "relative", overflow: "hidden", borderBottom: "1px solid var(--border-color)" }}>
        <div className="cad-grid" style={{ position: "absolute", inset: 0, opacity: 0.5 }} />
        <div className="container-custom" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>Portfolio</div>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: "800", fontFamily: "Playfair Display, serif", marginBottom: "20px" }}>
            Our <span className="text-gold-gradient">Engineering Projects</span>
          </h1>
          <p style={{ color: "var(--slate-gray)", fontSize: "17px", maxWidth: "600px", margin: "0 auto", lineHeight: "1.8" }}>
            Review our track record of successfully delivered commercial, civil, and industrial developments in Telangana.
          </p>
        </div>
      </section>

      {/* Filter & Search */}
      <section style={{ padding: "30px 0", background: "var(--navy)", borderBottom: "1px solid var(--border-color)" }}>
        <div className="container-custom">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
            {/* Search */}
            <div style={{ position: "relative", minWidth: "300px", flex: "1 1 auto" }}>
              <Search size={16} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: "var(--slate-gray)" }} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects or locations..."
                className="form-input"
                style={{ paddingLeft: "44px" }}
              />
            </div>
            {/* Categories */}
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "2px",
                    border: activeCategory === cat ? "1px solid var(--gold)" : "1px solid var(--border-color)",
                    background: activeCategory === cat ? "var(--gold)" : "transparent",
                    color: activeCategory === cat ? "var(--pure-white)" : "var(--slate-gray)",
                    fontWeight: "700",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    cursor: "pointer",
                    fontFamily: "Space Grotesk, sans-serif",
                    transition: "all 0.3s ease",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <p style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", marginBottom: "32px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px" }}>
            Showing {filtered.length} Case Studies
          </p>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "24px" }}>
            {filtered.map((project) => (
              <div
                key={project.id}
                className="corp-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: "32px",
                  borderTop: `3px solid var(--border-color)`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderTopColor = "var(--gold)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderTopColor = "var(--border-color)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "16px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: "700",
                        color: "var(--gold)",
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                        background: "var(--navy-light)",
                        border: "1px solid var(--border-color)",
                        padding: "4px 10px",
                        borderRadius: "2px",
                        fontFamily: "Space Grotesk, sans-serif",
                      }}
                    >
                      {project.category}
                    </span>
                    <span
                      style={{
                        padding: "4px 10px",
                        background: project.status === "Ongoing" ? "rgba(217, 119, 6, 0.08)" : "rgba(22, 163, 74, 0.08)",
                        border: `1px solid ${project.status === "Ongoing" ? "rgba(217, 119, 6, 0.2)" : "rgba(22, 163, 74, 0.2)"}`,
                        borderRadius: "2px",
                        color: project.status === "Ongoing" ? "#D97706" : "#16A34A",
                        fontSize: "11px",
                        fontWeight: "700",
                        fontFamily: "Space Grotesk, sans-serif",
                      }}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: "19px",
                      fontWeight: "700",
                      color: "var(--white)",
                      fontFamily: "Playfair Display, serif",
                      marginBottom: "10px",
                    }}
                  >
                    {project.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--slate-gray)",
                      fontSize: "14px",
                      lineHeight: "1.6",
                      marginBottom: "24px",
                    }}
                  >
                    {project.desc}
                  </p>
                </div>

                <div>
                  {/* Spec Strip */}
                  <div
                    style={{
                      borderTop: "1px solid var(--border-color)",
                      borderBottom: "1px solid var(--border-color)",
                      padding: "12px 0",
                      marginBottom: "20px",
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "12px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--slate-gray)" }}>
                      <MapPin size={12} color="var(--gold)" />
                      {project.location}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--white)", fontWeight: "600", fontFamily: "Space Grotesk, sans-serif" }}>
                      <Layers size={12} color="var(--gold)" />
                      {project.area}
                    </div>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "11px", color: "var(--slate-gray)", display: "flex", alignItems: "center", gap: "4px" }}>
                      <Calendar size={12} color="var(--gold)" />
                      Year: {project.year}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 0", color: "var(--slate-gray)" }}>
              <AlertCircle size={48} color="var(--gold)" style={{ margin: "0 auto 16px" }} />
              <p>No projects match your current filters. Try resetting search parameters.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
