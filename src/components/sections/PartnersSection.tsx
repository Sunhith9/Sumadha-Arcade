"use client";
import { ShieldCheck, FileCheck, CheckCircle } from "lucide-react";

const partners = [
  { name: "JSW Steel", desc: "Reinforcement Steel" },
  { name: "UltraTech Cement", desc: "High-Grade Concrete" },
  { name: "Tata Projects", desc: "Contracting Alliances" },
  { name: "L&T Construction", desc: "Engineering Alliances" },
  { name: "ACC Limited", desc: "Binding Cement" },
  { name: "Ambuja Cements", desc: "Foundation Binder" },
];

const certifications = [
  { title: "ISO 9001:2015", subtitle: "Quality Systems Management", icon: ShieldCheck },
  { title: "ISO 14001:2015", subtitle: "Environmental Standards Compliance", icon: LeafCheck },
  { title: "OHSAS 18001", subtitle: "Civil Occupational Health & Safety", icon: FileCheck },
  { title: "BIS Certified", subtitle: "Indian Bureau of Standards Grade", icon: CheckCircle },
];

// Helper icon component for Leaf check to avoid typescript compile issues
function LeafCheck({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.58-1 8.5C15 15.5 12.3 19.8 11 20z"/>
      <path d="M19 2c-2.26 4.33-5.27 7.14-8 10"/>
    </svg>
  );
}

export default function PartnersSection() {
  const allPartners = [...partners, ...partners];

  return (
    <section
      id="partners"
      className="cad-grid"
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid var(--border-color)",
        position: "relative",
        padding: "80px 0"
      }}
    >
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>
            Quality Standards
          </div>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: "950",
              fontFamily: "Playfair Display, serif",
              marginBottom: "12px",
              color: "var(--white)"
            }}
          >
            Alliances & <span className="text-gold-gradient">Certifications</span>
          </h2>
          <p style={{ color: "var(--slate-gray)", fontSize: "14.5px" }}>
            We work with leading suppliers and maintain certified civil engineering protocols.
          </p>
        </div>

        {/* Slow Grayscale Scrolling Marquee */}
        <div
          className="marquee-container"
          style={{
            marginBottom: "56px",
            background: "var(--navy)",
            border: "1px solid var(--border-color)",
            padding: "24px 0",
            borderRadius: "4px",
          }}
        >
          {/* Edge fades */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: "60px",
              background: "linear-gradient(90deg, var(--navy), transparent)",
              zIndex: 2,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              bottom: 0,
              width: "60px",
              background: "linear-gradient(-90deg, var(--navy), transparent)",
              zIndex: 2,
              pointerEvents: "none",
            }}
          />

          <div className="marquee-track" style={{ gap: "20px" }}>
            {allPartners.map((partner, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 36px",
                  borderRight: "1px solid var(--border-color)",
                  minWidth: "180px",
                }}
              >
                <span
                  style={{
                    color: "var(--white)",
                    fontSize: "16px",
                    fontWeight: "700",
                    fontFamily: "Space Grotesk, sans-serif",
                    letterSpacing: "0.5px",
                    marginBottom: "2px",
                  }}
                >
                  {partner.name}
                </span>
                <span style={{ color: "var(--slate-gray)", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  {partner.desc}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Grid */}
        <div>
          <p
            style={{
              textAlign: "center",
              color: "var(--slate-gray)",
              fontSize: "12px",
              letterSpacing: "2px",
              fontFamily: "Space Grotesk, sans-serif",
              textTransform: "uppercase",
              marginBottom: "24px",
              fontWeight: "700",
            }}
          >
            Safety & Standard Compliance Certifications
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >
            {certifications.map((cert, idx) => {
              const Icon = cert.icon;
              return (
                <div
                  key={idx}
                  style={{
                    padding: "24px",
                    background: "var(--navy)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                    boxShadow: "0 10px 30px rgba(15, 81, 50, 0.02)"
                  }}
                >
                  <div style={{ color: "var(--gold)", marginTop: "4px" }}>
                    <Icon size={20} color="var(--gold)" />
                  </div>
                  <div>
                    <div
                      style={{
                        color: "var(--white)",
                        fontWeight: "700",
                        fontSize: "15px",
                        fontFamily: "Space Grotesk, sans-serif",
                        marginBottom: "4px",
                      }}
                    >
                      {cert.title}
                    </div>
                    <div
                      style={{
                        color: "var(--slate-gray)",
                        fontSize: "12px",
                        lineHeight: "1.4",
                      }}
                    >
                      {cert.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
