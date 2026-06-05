"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";

const timelinePhases = [
  {
    num: "01",
    phase: "FOUNDATION",
    title: "Geotechnical & Base Foundation",
    description: "Detailed soil boring tests, excavation coordinates marking, and high-strength concrete foundation pile casting to secure structural load capability.",
    specs: [
      "Seismic soil analysis & grading",
      "Excavation & sub-base compacting",
      "Steel-reinforced structural footing",
      "Waterproofing barrier sealing"
    ],
    technicalDrawing: (
      <svg width="100%" height="200" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gold">
        {/* Soil layers */}
        <line x1="10" y1="50" x2="90" y2="50" strokeDasharray="1 2" />
        <line x1="10" y1="40" x2="90" y2="40" strokeDasharray="1 1" />
        {/* Footing outline */}
        <motion.path 
          d="M 30,30 L 70,30 L 70,38 L 80,38 L 80,48 L 20,48 L 20,38 L 30,38 Z"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8 }}
          fill="rgba(15, 81, 50, 0.05)"
          strokeWidth="0.8"
        />
        {/* Rebars */}
        <motion.g 
          stroke="var(--slate-gray)" 
          strokeWidth="0.3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <line x1="25" y1="44" x2="75" y2="44" />
          <line x1="35" y1="34" x2="35" y2="48" />
          <line x1="65" y1="34" x2="65" y2="48" />
        </motion.g>
        {/* Label */}
        <text x="50" y="55" fill="var(--slate-gray)" fontSize="3" textAnchor="middle" fontFamily="Space Grotesk">SEISMIC FOOTING DEVIATION: ±0.00mm</text>
      </svg>
    )
  },
  {
    num: "02",
    phase: "SUPERSTRUCTURE",
    title: "Structural Columns & Slab Casting",
    description: "Erecting vertical structural columns, load-bearing concrete walls, and post-tensioned horizontal concrete floor slabs using crane logistics.",
    specs: [
      "High-grade M40 concrete pours",
      "Vertical structural steel frames",
      "Post-tensioned slab stringing",
      "Load deflection checks"
    ],
    technicalDrawing: (
      <svg width="100%" height="200" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gold">
        {/* Slab 1 */}
        <motion.rect 
          x="20" y="45" width="60" height="4" 
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} 
          fill="rgba(15, 81, 50, 0.05)" strokeWidth="0.8"
        />
        {/* Columns */}
        <motion.line x1="30" y1="45" x2="30" y2="20" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2 }} strokeWidth="1" />
        <motion.line x1="70" y1="45" x2="70" y2="20" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2 }} strokeWidth="1" />
        {/* Slab 2 */}
        <motion.rect 
          x="20" y="16" width="60" height="4" 
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5 }}
          fill="rgba(15, 81, 50, 0.05)" strokeWidth="0.8"
        />
        {/* Height Dimension */}
        <line x1="85" y1="16" x2="85" y2="45" stroke="#C5A85C" strokeWidth="0.4" />
        <text x="88" y="33" fill="#C5A85C" fontSize="3" fontFamily="Space Grotesk">H: 3.60m</text>
      </svg>
    )
  },
  {
    num: "03",
    phase: "MEP INTEGRATION",
    title: "Mechanical, Electrical & Plumbing",
    description: "Installing vital operational arteries, core electrical distribution systems, high-capacity copper plumbing networks, and climate control HVAC conduit lines.",
    specs: [
      "Concealed electrical bus duct layouts",
      "CPVC heavy-duty plumbing risers",
      "Commercial HVAC damper systems",
      "Integrated fire suppression lines"
    ],
    technicalDrawing: (
      <svg width="100%" height="200" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gold">
        {/* Walls */}
        <rect x="25" y="10" width="50" height="40" stroke="var(--slate-gray)" strokeWidth="0.4" strokeDasharray="1 1" />
        {/* Pipes drawing */}
        <motion.path 
          d="M 30,10 L 30,35 L 70,35 L 70,50" 
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          stroke="var(--gold)" strokeWidth="1.5"
        />
        <motion.path 
          d="M 35,10 L 35,30 L 65,30 L 65,50" 
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3 }}
          stroke="#C5A85C" strokeWidth="1"
        />
        <circle cx="30" cy="35" r="2" fill="var(--gold)" />
        <circle cx="65" cy="30" r="2" fill="#C5A85C" />
        <text x="50" y="45" fill="var(--slate-gray)" fontSize="3" textAnchor="middle" fontFamily="Space Grotesk">MEP INTEGRITY VERIFIED // OK</text>
      </svg>
    )
  },
  {
    num: "04",
    phase: "ENCLOSURE",
    title: "Facade Glazing & Internal Finishes",
    description: "Mounting architectural exterior curtain walls, insulating double glazed window spans, drywalling framing, and installing micro-finish flooring.",
    specs: [
      "Double-glazed facade glazing",
      "External stone cladding brackets",
      "Precision floor screed pouring",
      "Thermal insulation layering"
    ],
    technicalDrawing: (
      <svg width="100%" height="200" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gold">
        {/* Building frame */}
        <line x1="20" y1="5" x2="20" y2="55" stroke="var(--slate-gray)" strokeWidth="0.5" />
        {/* Glass panel assemblies */}
        <motion.rect x="24" y="8" width="52" height="18" stroke="var(--gold)" strokeWidth="0.8" fill="rgba(15, 81, 50, 0.05)" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} />
        <motion.rect x="24" y="30" width="52" height="18" stroke="var(--gold)" strokeWidth="0.8" fill="rgba(15, 81, 50, 0.05)" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} />
        {/* Glass glare effect lines */}
        <line x1="30" y1="12" x2="45" y2="22" stroke="rgba(15, 81, 50, 0.3)" strokeWidth="0.5" />
        <line x1="30" y1="34" x2="45" y2="44" stroke="rgba(15, 81, 50, 0.3)" strokeWidth="0.5" />
        <text x="50" y="54" fill="var(--slate-gray)" fontSize="3" textAnchor="middle" fontFamily="Space Grotesk">GLASS INSULATION COEFF: U = 1.2W/m²K</text>
      </svg>
    )
  },
  {
    num: "05",
    phase: "HANDOVER",
    title: "Testing, Commissioning & Delivery",
    description: "Conducting structural integrity audits, MEP utility systems dry-runs, commissioning safety certs, and formal property title deed transfer.",
    specs: [
      "MEP equipment dry run logs",
      "Fire safety clearance certifications",
      "Final structural stability check",
      "Turnkey keys & manual handouts"
    ],
    technicalDrawing: (
      <svg width="100%" height="200" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gold">
        {/* Check badge */}
        <motion.circle cx="50" cy="25" r="14" stroke="var(--gold)" strokeWidth="1" fill="rgba(15, 81, 50, 0.05)" initial={{ scale: 0 }} animate={{ scale: 1 }} />
        <motion.path d="M 43,25 L 48,30 L 58,20" stroke="var(--gold)" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3 }} />
        {/* Stamp text */}
        <text x="50" y="48" fill="var(--gold)" fontSize="4.5" fontWeight="700" textAnchor="middle" fontFamily="Space Grotesk">COMMISSIONED & PASSED</text>
        <text x="50" y="54" fill="var(--slate-gray)" fontSize="3" textAnchor="middle" fontFamily="Space Grotesk">WARRANTY TERM: 10 YEARS CIVIL</text>
      </svg>
    )
  }
];

export default function WhyChooseUs() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="why-us"
      className="cad-grid"
      style={{
        background: "#F9FAF9",
        borderTop: "1px solid var(--border-color)",
        borderBottom: "1px solid var(--border-color)",
        padding: "120px 0",
        position: "relative",
      }}
    >
      {/* Decorative vertical blueprint coordinate strips */}
      <div style={{
        position: "absolute",
        left: "32px",
        top: "10%",
        bottom: "10%",
        width: "1px",
        background: "linear-gradient(180deg, rgba(15, 81, 50, 0) 0%, rgba(15, 81, 50, 0.08) 50%, rgba(15, 81, 50, 0) 100%)",
        pointerEvents: "none"
      }} />

      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>
            Operational Process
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
            Interactive <span className="text-gold-gradient">Construction Timeline</span>
          </h2>
          <div className="divider-gold-center" />
          <p
            style={{
              color: "var(--slate-gray)",
              fontSize: "15px",
              maxWidth: "540px",
              margin: "0 auto",
              lineHeight: "1.7",
            }}
          >
            Follow the engineering-led milestones we coordinate to transform CAD designs into completed landmarks.
          </p>
        </div>

        {/* Step Selector Ribbon */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "800px",
          margin: "0 auto 56px",
          position: "relative",
          padding: "0 24px"
        }}>
          {/* Connector Line */}
          <div style={{
            position: "absolute",
            left: "48px",
            right: "48px",
            height: "2px",
            background: "rgba(15, 81, 50, 0.1)",
            zIndex: 1
          }}>
            <div style={{
              height: "100%",
              background: "var(--gold)",
              width: `${(activeStep / (timelinePhases.length - 1)) * 100}%`,
              transition: "width 0.4s ease"
            }} />
          </div>

          {timelinePhases.map((phase, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                background: activeStep === i ? "var(--gold)" : "#FFFFFF",
                border: `2px solid ${activeStep === i ? "var(--gold)" : "rgba(15, 81, 50, 0.2)"}`,
                color: activeStep === i ? "#FFFFFF" : "var(--gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "700",
                fontSize: "14px",
                cursor: "pointer",
                position: "relative",
                zIndex: 2,
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                fontFamily: "Space Grotesk, sans-serif"
              }}
            >
              {phase.num}
              {/* Bottom label */}
              <span style={{
                position: "absolute",
                top: "56px",
                whiteSpace: "nowrap",
                fontSize: "9.5px",
                fontWeight: "700",
                color: activeStep === i ? "var(--gold)" : "var(--slate-gray)",
                fontFamily: "Space Grotesk, sans-serif",
                letterSpacing: "1px"
              }}>
                {phase.phase}
              </span>
            </button>
          ))}
        </div>

        {/* Detailed Timeline Panel */}
        <div style={{ maxWidth: "960px", margin: "80px auto 0" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "48px",
                background: "#FFFFFF",
                border: "1px solid var(--border-color)",
                borderRadius: "4px",
                padding: "40px",
                boxShadow: "0 10px 30px rgba(15, 81, 50, 0.03)"
              }}
            >
              {/* Left Details */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <span style={{
                    fontSize: "11px",
                    color: "#C5A85C",
                    fontWeight: "700",
                    fontFamily: "Space Grotesk, sans-serif",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: "12px"
                  }}>
                    MILESTONE {timelinePhases[activeStep].num} {"//"} PHASE SPEC
                  </span>
                  <h3 style={{
                    color: "var(--white)",
                    fontSize: "24px",
                    fontFamily: "Playfair Display, serif",
                    fontWeight: "800",
                    marginBottom: "16px"
                  }}>
                    {timelinePhases[activeStep].title}
                  </h3>
                  <p style={{
                    color: "var(--slate-gray)",
                    fontSize: "14.5px",
                    lineHeight: "1.7",
                    marginBottom: "28px"
                  }}>
                    {timelinePhases[activeStep].description}
                  </p>
                </div>

                {/* Specs List */}
                <div>
                  <h4 style={{
                    fontSize: "12px",
                    fontFamily: "Space Grotesk, sans-serif",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: "var(--white)",
                    marginBottom: "16px",
                    fontWeight: "700"
                  }}>
                    Technical Quality Metrics
                  </h4>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    {timelinePhases[activeStep].specs.map((spec, index) => (
                      <div key={index} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <CheckCircle size={14} color="var(--gold)" style={{ flexShrink: 0 }} />
                        <span style={{ fontSize: "13px", color: "var(--white)", fontWeight: "500" }}>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Technical Blueprint Canvas */}
              <div style={{
                background: "var(--navy)",
                border: "1px solid var(--border-color)",
                borderRadius: "4px",
                padding: "24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                minHeight: "220px",
                overflow: "hidden"
              }}>
                {/* Micro CAD overlay lines */}
                <div style={{ position: "absolute", top: "12px", left: "12px", fontSize: "7px", fontFamily: "Space Grotesk, monospace", opacity: 0.4, color: "var(--gold)" }}>
                  SYS_COORD_A // {timelinePhases[activeStep].phase}
                </div>
                {/* Interactive SVG Drawing */}
                {timelinePhases[activeStep].technicalDrawing}
              </div>

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
