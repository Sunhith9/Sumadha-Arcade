"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Residential Construction",
    slug: "residential",
    desc: "Luxury custom villas, independent houses, gated communities, and high-rise apartments built to precise client specs.",
    tags: ["Custom Villas", "Smart Homes", "Vastu Compliant"],
  },
  {
    title: "Commercial Construction",
    slug: "commercial",
    desc: "State-of-the-art corporate offices, retail developments, corporate parks, and hospitality hubs.",
    tags: ["Office Hubs", "Retail Centers", "Mixed-Use"],
  },
  {
    title: "Industrial Construction",
    slug: "industrial",
    desc: "Heavy machinery facilities, cold storages, manufacturing plants, and logistics warehouses.",
    tags: ["Warehouses", "Factories", "MEP Planning"],
  },
  {
    title: "Infrastructure Development",
    slug: "infrastructure",
    desc: "Public infrastructure assets, regional roads, local bridges, utilities, and civic facilities.",
    tags: ["Civic Assets", "Roads & Bridges", "Utilities"],
  },
  {
    title: "Renovation & Remodeling",
    slug: "renovation",
    desc: "Comprehensive remodeling, seismic retrofitting, interior fit-outs, and structural repairs.",
    tags: ["Retrofits", "Fit-Outs", "Upgrades"],
  },
  {
    title: "Architecture & Design",
    slug: "architecture",
    desc: "Aesthetic building plan design, landscape planning, and detailed 3D visualization walks.",
    tags: ["3D Modelling", "BIM Services", "Masterplanning"],
  },
  {
    title: "Project Management",
    slug: "project-management",
    desc: "Scheduling control, cost management, material tracking, and daily quality logs.",
    tags: ["Budget Control", "Scheduling", "Quality Audits"],
  },
  {
    title: "Interior Fit-Out Solutions",
    slug: "interior-fitout",
    desc: "Modern office spacing, custom residential millwork, acoustic panels, and turnkey handovers.",
    tags: ["Millwork", "Acoustics", "Turnkey Handovers"],
  },
];

function TechnicalIcon({ type, hovered }: { type: string; hovered: boolean }) {
  return (
    <div 
      style={{ 
        color: "var(--gold)", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        width: "56px",
        height: "56px",
        background: "rgba(15, 81, 50, 0.05)",
        border: "1px solid rgba(15, 81, 50, 0.15)",
        borderRadius: "4px",
        marginBottom: "24px"
      }}
    >
      {type === "residential" && (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <motion.path 
            d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" 
            animate={{ pathLength: hovered ? [0, 1] : 1 }} 
            transition={{ duration: 0.8 }} 
          />
          <motion.polyline 
            points="9 22 9 12 15 12 15 22" 
            animate={{ pathLength: hovered ? [0, 1] : 1 }} 
            transition={{ duration: 0.5, delay: 0.2 }} 
          />
        </svg>
      )}
      {type === "commercial" && (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <motion.rect x="4" y="2" width="16" height="20" rx="2" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.8 }} />
          <motion.line x1="9" y1="6" x2="9" y2="6.01" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.3 }} />
          <motion.line x1="15" y1="6" x2="15" y2="6.01" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.3, delay: 0.1 }} />
          <motion.line x1="9" y1="11" x2="9" y2="11.01" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.3, delay: 0.2 }} />
          <motion.line x1="15" y1="11" x2="15" y2="11.01" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.3, delay: 0.3 }} />
          <motion.line x1="9" y1="16" x2="9" y2="16.01" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.3, delay: 0.4 }} />
          <motion.line x1="15" y1="16" x2="15" y2="16.01" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.3, delay: 0.5 }} />
        </svg>
      )}
      {type === "industrial" && (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <motion.path d="M2 20h20M14 20V8l-4 4V8l-4 4v8" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.8 }} />
          <motion.path d="M18 20V4h3v16" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.5, delay: 0.3 }} />
        </svg>
      )}
      {type === "infrastructure" && (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <motion.circle cx="12" cy="12" r="10" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.8 }} />
          <motion.path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.6, delay: 0.2 }} />
          <motion.line x1="2" y1="12" x2="22" y2="12" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.5, delay: 0.3 }} />
        </svg>
      )}
      {type === "renovation" && (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <motion.path d="m15 5 4 4" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.5 }} />
          <motion.path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.8, delay: 0.1 }} />
        </svg>
      )}
      {type === "architecture" && (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <motion.path d="M12 22V12m0 0L8 4m4 8l4-8" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.8 }} />
          <motion.path d="M6 12a6 6 0 0 1 12 0" strokeDasharray="2 2" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.5, delay: 0.3 }} />
        </svg>
      )}
      {type === "project-management" && (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <motion.rect x="3" y="4" width="18" height="16" rx="2" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.8 }} />
          <motion.line x1="3" y1="10" x2="21" y2="10" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.4, delay: 0.2 }} />
          <motion.line x1="9" y1="14" x2="15" y2="14" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.3, delay: 0.4 }} />
        </svg>
      )}
      {type === "interior-fitout" && (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <motion.rect x="4" y="4" width="16" height="16" rx="1" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.8 }} />
          <motion.path d="M9 9h6v6H9z" fill="rgba(15, 81, 50, 0.05)" animate={{ pathLength: hovered ? [0, 1] : 1 }} transition={{ duration: 0.5, delay: 0.3 }} />
        </svg>
      )}
    </div>
  );
}

function ServiceCard({ svc }: { svc: typeof services[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="corp-card"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "36px",
        background: "var(--navy)",
        border: "1px solid var(--border-color)"
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div>
        <TechnicalIcon type={svc.slug} hovered={hovered} />
        
        <h3
          style={{
            fontSize: "19px",
            fontWeight: "700",
            marginBottom: "12px",
            fontFamily: "Playfair Display, serif",
            color: "var(--white)",
          }}
        >
          {svc.title}
        </h3>
        <p
          style={{
            color: "var(--slate-gray)",
            fontSize: "14px",
            lineHeight: "1.6",
            marginBottom: "24px",
          }}
        >
          {svc.desc}
        </p>
      </div>

      <div>
        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            marginBottom: "24px",
          }}
        >
          {svc.tags.map((t) => (
            <span
              key={t}
              style={{
                padding: "4px 10px",
                background: "rgba(15, 81, 50, 0.04)",
                border: "1px solid var(--border-color)",
                borderRadius: "2px",
                color: "var(--white)",
                fontSize: "11px",
                fontWeight: "600",
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <Link
          href={`/services/${svc.slug}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "var(--gold)",
            fontSize: "13px",
            fontWeight: "700",
            textDecoration: "none",
            letterSpacing: "0.5px",
          }}
        >
          View Details
          <ArrowRight size={14} style={{ transition: "transform 0.2s" }} />
        </Link>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="cad-grid"
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid var(--border-color)",
        padding: "120px 0",
        position: "relative",
      }}
    >
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>
            Corporate Expertise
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
            Our <span className="text-gold-gradient">Engineering Services</span>
          </h2>
          <div className="divider-gold-center" />
          <p
            style={{
              color: "var(--slate-gray)",
              fontSize: "15px",
              maxWidth: "600px",
              margin: "0 auto",
              lineHeight: "1.7",
            }}
          >
            Sumadha Arcade designs, builds, and manages diverse civil projects. Our services deliver strict compliance, schedule control, and high safety standards.
          </p>
        </div>

        {/* Services Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {services.map((svc) => (
            <ServiceCard key={svc.slug} svc={svc} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: "center", marginTop: "56px" }}>
          <Link href="/services" className="btn-outline">
            View All Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
