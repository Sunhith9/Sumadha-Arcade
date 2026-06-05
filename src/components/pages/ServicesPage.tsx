"use client";
import Link from "next/link";
import { ArrowRight, Home, Building2, Factory, Globe, Hammer, Compass, BarChart3, Briefcase } from "lucide-react";

const services = [
  { id: "residential", title: "Residential Construction", icon: Home, color: "#C5A85C", description: "Custom luxury villas, independent houses, gated communities, and high-rise apartments built to precise code.", features: ["Custom Villas", "Smart Homes", "High-Rise Apartments", "Gated Projects", "Premium Finishes", "Vastu Compliant"] },
  { id: "commercial", title: "Commercial Construction", icon: Building2, color: "#4A9EFF", description: "Grade-A office complexes, modern retail developments, hotels, mixed-use buildings, and healthcare hubs.", features: ["Office Complexes", "Retail Malls", "Hotels & Resorts", "Mixed-Use Hubs", "Healthcare Centers", "Education Buildings"] },
  { id: "industrial", title: "Industrial Construction", icon: Factory, color: "#FF6B6B", description: "Pre-engineered steel warehouses, food processing units, factories, and cold storage facilities.", features: ["PEB Warehouses", "Factories", "Processing Plants", "Cold Storages", "Logistics Hubs", "MEP Planning"] },
  { id: "infrastructure", title: "Infrastructure Development", icon: Globe, color: "#4ECDC4", description: "Critical regional roads, transit bridges, local utilities, public assets, and municipal infrastructure works.", features: ["Roads & Highways", "Transit Bridges", "Utility Systems", "Civic Facilities", "Public Assets", "Urban Projects"] },
  { id: "renovation", title: "Renovation & Remodeling", icon: Hammer, color: "#A8D8A8", description: "Turnkey office space renovations, retrofitting projects, building extension works, and structural repairs.", features: ["Office Fit-outs", "Retrofitting", "Structural Repairs", "Building Extensions", "Facade Remodeling", "System Upgrades"] },
  { id: "architecture", title: "Architecture & Design", icon: Compass, color: "#DDA0DD", description: "Aesthetic building plan designs, structural blueprints, landscape engineering, and detailed 3D mockups.", features: ["Layout Plans", "3D Visualization", "Masterplanning", "Sustainable Design", "Landscape Design", "BIM Services"] },
  { id: "project-management", title: "Project Management", icon: BarChart3, color: "#FFB347", description: "Schedule tracking controls, material logistics planning, safety audit logs, and cost accounting.", features: ["Scheduling", "Budget Tracking", "Quality Audits", "Risk Mitigation", "Logistics Control", "Weekly Reporting"] },
  { id: "interior-fitout", title: "Interior Fit-Out Solutions", icon: Briefcase, color: "#87CEEB", description: "Premium customized corporate spacing finishes, millwork details, ceiling works, and turn-key hndovers.", features: ["Turnkey Offices", "Millwork Detail", "Commercial Ceilings", "Acoustic Fit-outs", "Aesthetic Lighting", "Handovers"] },
];

export default function ServicesPage() {
  return (
    <div style={{ background: "var(--navy-dark)", minHeight: "100vh", color: "var(--white)" }}>
      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg, var(--navy-dark), var(--navy))", padding: "160px 0 100px", position: "relative", overflow: "hidden", borderBottom: "1px solid var(--border-color)" }}>
        <div className="cad-grid" style={{ position: "absolute", inset: 0, opacity: 0.5 }} />
        <div className="container-custom" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>What We Offer</div>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: "800", fontFamily: "Playfair Display, serif", marginBottom: "20px" }}>
            Our <span className="text-gold-gradient">Construction Services</span>
          </h1>
          <p style={{ color: "var(--slate-gray)", fontSize: "17px", maxWidth: "600px", margin: "0 auto", lineHeight: "1.8" }}>
            Comprehensive construction, civil engineering, and project management solutions delivered to the highest standards.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "28px" }}>
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className="corp-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "36px",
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
                        width: "56px",
                        height: "56px",
                        borderRadius: "4px",
                        background: "var(--navy-light)",
                        border: "1px solid var(--border-color)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--gold)",
                        marginBottom: "20px",
                      }}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 style={{ fontSize: "20px", fontWeight: "700", color: "var(--white)", fontFamily: "Playfair Display, serif", marginBottom: "12px" }}>{service.title}</h3>
                    <p style={{ color: "var(--slate-gray)", fontSize: "14px", lineHeight: "1.6", marginBottom: "24px" }}>{service.description}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
                      {service.features.map((f) => (
                        <span key={f} style={{ padding: "4px 10px", background: "var(--navy-light)", border: "1px solid var(--border-color)", borderRadius: "2px", color: "var(--slate-gray)", fontSize: "11px", fontWeight: "600", fontFamily: "Space Grotesk, sans-serif" }}>
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Link href={`/services/${service.id}`} style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--gold)", fontSize: "14px", fontWeight: "700", textDecoration: "none", letterSpacing: "0.5px" }}>
                      Learn More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding-sm" style={{ background: "var(--navy)", borderTop: "1px solid var(--border-color)" }}>
        <div className="container-custom" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: "800", fontFamily: "Playfair Display, serif", marginBottom: "16px" }}>
            Ready to Begin?
          </h2>
          <p style={{ color: "var(--slate-gray)", fontSize: "15px", marginBottom: "28px" }}>Contact our engineering team today for a free project estimate.</p>
          <Link href="/contact" className="btn-primary">Request Free Estimate <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  );
}
