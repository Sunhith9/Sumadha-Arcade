"use client";
import { MessageSquare, FileText, Compass, HardHat, ClipboardCheck, Key } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Initial Consultation",
    description: "In-depth briefing meeting to align project scope, client budget thresholds, and local building codes.",
    icon: MessageSquare,
  },
  {
    num: "02",
    title: "Planning & Strategy",
    description: "Detailed timeline scheduling, resource mapping, risk logs, and initial cost estimations.",
    icon: FileText,
  },
  {
    num: "03",
    title: "Design & Engineering",
    description: "Certified architectural layouts, heavy structural concrete plans, and MEP blueprints.",
    icon: Compass,
  },
  {
    num: "04",
    title: "Construction Phase",
    description: "On-site excavation and civil works under supervision of designated project managers.",
    icon: HardHat,
  },
  {
    num: "05",
    title: "Quality Inspection",
    description: "Strict quality audits against Indian Standard (IS) codes and mechanical system checks.",
    icon: ClipboardCheck,
  },
  {
    num: "06",
    title: "Handover & Support",
    description: "Final client walkthrough, occupancy document handovers, and warranty certifications.",
    icon: Key,
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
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
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>
            Operational Workflow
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
            Our <span className="text-gold-gradient">Methodical Process</span>
          </h2>
          <div className="divider-gold-center" />
          <p
            style={{
              color: "var(--slate-gray)",
              fontSize: "15px",
              maxWidth: "520px",
              margin: "0 auto",
              lineHeight: "1.7",
            }}
          >
            A systematic, engineering-led approach ensuring error-free handovers on schedule.
          </p>
        </div>

        {/* Steps Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            position: "relative",
          }}
        >
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="corp-card"
                style={{
                  padding: "36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minHeight: "240px",
                  borderTop: "3px solid var(--border-color)",
                  background: "var(--navy)"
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
                      marginBottom: "20px",
                    }}
                  >
                    <div
                      style={{
                        width: "44px",
                        height: "44px",
                        background: "rgba(15, 81, 50, 0.05)",
                        border: "1px solid var(--border-color)",
                        borderRadius: "4px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--gold)",
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <span
                      style={{
                        fontSize: "24px",
                        fontWeight: "800",
                        color: "rgba(15, 81, 50, 0.15)",
                        fontFamily: "Space Grotesk, sans-serif",
                      }}
                    >
                      {step.num}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: "700",
                      color: "var(--white)",
                      fontFamily: "Playfair Display, serif",
                      marginBottom: "10px",
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--slate-gray)",
                      fontSize: "13.5px",
                      lineHeight: "1.6",
                    }}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
