"use client";
import Link from "next/link";
import { Home, Building2, Factory, Globe, Wrench, Compass, Users, Sofa, ArrowRight } from "lucide-react";

const services = [
  { id: "residential", title: "Residential Construction", desc: "Building dream homes with quality and precision.", icon: Home },
  { id: "commercial", title: "Commercial Construction", desc: "Creating functional and sustainable commercial spaces.", icon: Building2 },
  { id: "industrial", title: "Industrial Construction", desc: "Delivering durable and efficient industrial structures.", icon: Factory },
  { id: "infrastructure", title: "Infrastructure Development", desc: "Building critical infrastructure for a stronger future.", icon: Globe },
  { id: "renovation", title: "Renovation & Remodeling", desc: "Transforming spaces with innovative renovation solutions.", icon: Wrench },
  { id: "architecture", title: "Architecture & Design", desc: "Designing structures that inspire and elevate communities.", icon: Compass },
  { id: "project-management", title: "Project Management", desc: "Ensuring smooth execution with transparency and efficiency.", icon: Users },
  { id: "interior-fitout", title: "Interior Fit-Out Solutions", desc: "Delivering elegant and functional interior solutions.", icon: Sofa }
];

export default function AboutPreview() {
  return (
    <section
      id="about-preview"
      className="cad-grid"
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid var(--border-color)",
        position: "relative",
        padding: "100px 0",
      }}
    >
      <div className="container-custom">
        {/* Main 3-Column Layout Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
            gap: "40px",
            alignItems: "center",
          }}
        >
          
          {/* Column 1: About Us Text (50% width) */}
          <div className="lg:col-span-6" style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
            {/* Tagline with line */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <div style={{ width: "24px", height: "2px", background: "var(--gold)" }} />
              <span style={{ color: "var(--gold)", fontSize: "11px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", fontFamily: "Space Grotesk, sans-serif" }}>
                ABOUT US
              </span>
            </div>
            
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: "900",
                lineHeight: "1.2",
                fontFamily: "Playfair Display, serif",
                color: "var(--white)",
                marginBottom: "20px",
              }}
            >
              We Build with <br />
              <span className="text-gold-gradient">Passion & Integrity</span>
            </h2>
            
            <p
              style={{
                fontSize: "15px",
                color: "var(--slate-gray)",
                lineHeight: "1.8",
                fontFamily: "Inter, sans-serif",
                marginBottom: "28px",
                maxWidth: "500px",
              }}
            >
              With a legacy of trust and a vision for excellence, Sumadha Arcade has successfully delivered projects that stand the test of time. Our commitment to quality craftsmanship and innovative engineering ensures every structure we build becomes a landmark of distinction.
            </p>
            
            <Link
              href="/about"
              className="btn-outline"
              style={{
                padding: "14px 32px",
                fontSize: "12px",
                letterSpacing: "1.5px",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                width: "fit-content",
              }}
            >
              KNOW MORE ABOUT US <ArrowRight size={14} />
            </Link>
          </div>

          {/* Column 2: Building Image Column (50% width) */}
          <div
            className="lg:col-span-6"
            style={{
              position: "relative",
              height: "500px",
              borderRadius: "8px",
              overflow: "hidden",
              border: "1px solid var(--border-color)",
              boxShadow: "0 20px 50px rgba(15, 81, 50, 0.08)",
            }}
          >
            <img
              src="/images/about_building.png"
              alt="Luxury Apartment Building Hyderabad"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            {/* Floating Badge (Bottom Left) */}
            <div
              style={{
                position: "absolute",
                bottom: "30px",
                left: "30px",
                background: "var(--gold)",
                padding: "20px 24px",
                borderRadius: "6px",
                boxShadow: "0 10px 30px rgba(15, 81, 50, 0.3)",
                zIndex: 5,
              }}
            >
              <div
                style={{
                  fontSize: "24px",
                  fontWeight: "800",
                  color: "#FFFFFF",
                  fontFamily: "Space Grotesk, sans-serif",
                  lineHeight: 1.1,
                  marginBottom: "4px",
                }}
              >
                15+ Years
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "rgba(255, 255, 255, 0.8)",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Of Excellence
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
