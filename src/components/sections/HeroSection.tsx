"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const [sliderIndex, setSliderIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const [splitRatio, setSplitRatio] = useState(50); // percentage (0 to 100)
  const [cardWidth, setCardWidth] = useState(480);

  useEffect(() => {
    if (!cardRef.current) return;
    const updateWidth = () => {
      if (cardRef.current) {
        setCardWidth(cardRef.current.getBoundingClientRect().width);
      }
    };
    updateWidth();
    const timer = setTimeout(updateWidth, 100);
    window.addEventListener("resize", updateWidth);
    return () => {
      window.removeEventListener("resize", updateWidth);
      clearTimeout(timer);
    };
  }, []);


  const [isTracking, setIsTracking] = useState(false);

  // Handle interactive click-to-track split reveal
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isTracking || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse X relative to the card
    const rawPct = (x / rect.width) * 100;
    const clampedPct = Math.min(Math.max(rawPct, 0), 100);
    setSplitRatio(Math.round(clampedPct));
  };

  const handleClick = () => {
    setIsTracking(!isTracking);
  };

  // Slider timing to simulate active steps "01 - 02 - 03"
  useEffect(() => {
    const timer = setInterval(() => {
      setSliderIndex((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="cad-grid"
      style={{
        minHeight: "95vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        overflow: "visible",
        background: "#F9FAF9",
        padding: "120px 0 140px", // space for floating stats bar
        borderBottom: "1px solid var(--border-color)",
        marginBottom: "120px",
      }}
    >
      {/* Dynamic Background Crane */}
      <div
        style={{
          position: "absolute",
          right: "5%",
          top: "10%",
          width: "300px",
          height: "400px",
          opacity: 0.12,
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 250 350" fill="none">
          {/* Crane structure */}
          <rect x="170" y="80" width="6" height="270" stroke="var(--gold)" strokeWidth="1" strokeDasharray="3 3" />
          <motion.g
            style={{ originX: "173px", originY: "80px" }}
            animate={{ rotate: [-8, 8, -8] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          >
            <line x1="10" y1="80" x2="240" y2="80" stroke="var(--gold)" strokeWidth="1.5" />
            <line x1="173" y1="40" x2="50" y2="80" stroke="var(--gold)" strokeWidth="0.8" />
            <polygon points="168,80 173,40 178,80" stroke="var(--gold)" strokeWidth="1" />
            <motion.g
              animate={{ x: [0, 100, 0] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect x="60" y="80" width="8" height="4" fill="var(--gold)" />
              <line x1="64" y1="84" x2="64" y2="160" stroke="var(--gold)" strokeWidth="0.5" />
              <circle cx="64" cy="160" r="2.5" fill="var(--gold)" />
            </motion.g>
          </motion.g>
        </svg>
      </div>

      <div className="container-custom" style={{ position: "relative", zIndex: 10, width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "60px", alignItems: "center" }}>
          
          {/* Left Text Column */}
          <div>
            {/* Tagline Badge with Green Line */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ width: "32px", height: "2px", background: "var(--gold)" }} />
              <span
                style={{
                  color: "var(--gold)",
                  fontSize: "11px",
                  fontWeight: "700",
                  letterSpacing: "2.5px",
                  textTransform: "uppercase",
                  fontFamily: "Space Grotesk, sans-serif",
                }}
              >
                WELCOME TO SUMADHA ARCADE
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1
              style={{
                fontSize: "clamp(2.5rem, 4.5vw, 3.8rem)",
                fontWeight: "900",
                lineHeight: "1.15",
                fontFamily: "Playfair Display, serif",
                marginBottom: "24px",
                color: "var(--white)",
              }}
            >
              Building Strong <br />
              Foundations for <br />
              a <span className="text-gold-gradient" style={{ display: "inline-block" }}>Better Tomorrow</span>
            </h1>
            
            <p
              style={{
                fontSize: "15px",
                color: "var(--slate-gray)",
                lineHeight: "1.8",
                maxWidth: "480px",
                fontFamily: "Inter, sans-serif",
                marginBottom: "36px",
              }}
            >
              Sumadha Arcade delivers innovative construction solutions with precision, quality and a commitment to excellence.
            </p>

            {/* Call to Actions */}
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "48px" }}>
              <Link href="/contact" className="btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                GET A QUOTE <ArrowRight size={14} />
              </Link>
              <Link
                href="/projects"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 34px",
                  background: "transparent",
                  color: "var(--white)",
                  fontWeight: "700",
                  fontSize: "12px",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  borderRadius: "4px",
                  border: "1px solid rgba(15, 81, 50, 0.2)",
                  textDecoration: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--gold)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(15, 81, 50, 0.2)")}
              >
                EXPLORE PROJECTS <ArrowRight size={14} />
              </Link>
            </div>

            {/* Progress indicator: 01 -- 02 -- 03 */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px", fontFamily: "Space Grotesk, sans-serif", fontSize: "11px", fontWeight: "700", color: "var(--slate-gray)" }}>
              <span style={{ color: sliderIndex === 0 ? "var(--gold)" : "inherit", transition: "color 0.3s" }}>01</span>
              <div style={{ width: "24px", height: "1px", background: sliderIndex === 0 ? "var(--gold)" : "rgba(15,81,50,0.15)", transition: "background 0.3s" }} />
              <span style={{ color: sliderIndex === 1 ? "var(--gold)" : "inherit", transition: "color 0.3s" }}>02</span>
              <div style={{ width: "24px", height: "1px", background: sliderIndex === 1 ? "var(--gold)" : "rgba(15,81,50,0.15)", transition: "background 0.3s" }} />
              <span style={{ color: sliderIndex === 2 ? "var(--gold)" : "inherit", transition: "color 0.3s" }}>03</span>
            </div>
          </div>

          {/* Right Blueprint-to-Building Interactive Column */}
          <div style={{ display: "flex", justifyContent: "center", position: "relative" }}>
            {/* Tower crane in background behind completed building */}
            <div style={{ position: "absolute", right: "-20px", top: "-40px", width: "120px", height: "160px", opacity: 0.25, pointerEvents: "none", zIndex: 0 }}>
              <svg width="100%" height="100%" viewBox="0 0 100 120" fill="none">
                <line x1="70" y1="120" x2="70" y2="20" stroke="var(--gold)" strokeWidth="0.8" />
                <line x1="10" y1="20" x2="95" y2="20" stroke="var(--gold)" strokeWidth="0.8" />
                <line x1="70" y1="20" x2="30" y2="5" stroke="var(--gold)" strokeWidth="0.5" />
              </svg>
            </div>

            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onClick={handleClick}
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "480px",
                height: "440px",
                borderRadius: "8px",
                overflow: "hidden",
                border: "1px solid var(--border-color)",
                boxShadow: "0 20px 50px rgba(15, 81, 50, 0.08)",
                cursor: "ew-resize",
                zIndex: 2,
              }}
            >
              {/* Completed Building Image Layer (Standard Photo) */}
              <div style={{ width: "100%", height: "100%", position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero_building.png"
                  alt="Sumadha Arcade Finished Building"
                  draggable="false"
                  style={{ width: "100%", height: "100%", objectFit: "cover", userSelect: "none" }}
                />
              </div>

              {/* Blueprint Wireframe Layer (Clipped dynamically on hover) */}
              <div
                className="blueprint-grid"
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 2,
                  width: `${splitRatio}%`,
                  overflow: "hidden",
                  transition: "none", // responsive real-time hover
                  borderRight: "2px solid var(--gold)",
                }}
              >
                {/* Embedded inner container at full width to avoid stretching */}
                <div style={{ width: cardWidth, height: "100%", position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", pointerEvents: "none" }}>
                    <svg width="280" height="280" viewBox="0 0 100 100" stroke="rgba(255,255,255,0.7)" strokeWidth="0.3" fill="none" style={{ pointerEvents: "none" }}>
                      {/* Grid Lines */}
                      <line x1="15" y1="10" x2="15" y2="90" />
                      <line x1="35" y1="10" x2="35" y2="90" />
                      <line x1="55" y1="10" x2="55" y2="90" />
                      <line x1="75" y1="10" x2="75" y2="90" />
                      <line x1="10" y1="25" x2="90" y2="25" />
                      <line x1="10" y1="45" x2="90" y2="45" />
                      <line x1="10" y1="65" x2="90" y2="65" />
                      <line x1="10" y1="85" x2="90" y2="85" />
                      {/* Building Blueprint outlines */}
                      <rect x="25" y="20" width="50" height="65" stroke="var(--gold)" strokeWidth="0.8" />
                      <line x1="50" y1="20" x2="50" y2="85" stroke="var(--gold)" strokeWidth="0.5" />
                      {/* Technical coordinates and callouts */}
                      <text x="50" y="15" fill="#FFFFFF" fontSize="3.5" textAnchor="middle" fontFamily="Space Grotesk">SYS_MODEL: SM-A02 // SCALE: 1:150</text>
                      <line x1="25" y1="92" x2="75" y2="92" stroke="#FFFFFF" strokeWidth="0.3" />
                      <text x="50" y="96" fill="#FFFFFF" fontSize="3" textAnchor="middle" fontFamily="Space Grotesk">LENGTH: 50.0m</text>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Slider Split Handle Indicator */}
              <div
                style={{
                  position: "absolute",
                  left: `${splitRatio}%`,
                  top: 0,
                  bottom: 0,
                  width: "2px",
                  background: "var(--gold)",
                  zIndex: 3,
                  pointerEvents: "none",
                  transform: "translateX(-50%)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: "var(--gold)",
                    border: "2px solid #FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                  }}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <path d="M8 5l-7 7 7 7M16 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Statistics Bar (Overlaying at bottom of Hero) */}
      <div className="hero-stats-bar">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px", alignItems: "center" }}>
          
          {/* Stat 1 */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Outline House Icon */}
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="1.5" style={{ flexShrink: 0 }}>
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <div>
              <div style={{ fontSize: "22px", fontWeight: "800", color: "#FFFFFF", fontFamily: "Space Grotesk, sans-serif" }}>250+</div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.7)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>Projects Completed</div>
            </div>
          </div>

          {/* Stat 2 */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Outline Hardhat / Engineer Icon */}
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="1.5" style={{ flexShrink: 0 }}>
              <path d="M2 12a10 10 0 0 1 20 0H2z" />
              <path d="M5 12a7 7 0 0 1 14 0" />
              <path d="M12 2v3" />
            </svg>
            <div>
              <div style={{ fontSize: "22px", fontWeight: "800", color: "#FFFFFF", fontFamily: "Space Grotesk, sans-serif" }}>15+</div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.7)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>Years of Experience</div>
            </div>
          </div>

          {/* Stat 3 */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Outline Users / People Icon */}
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="1.5" style={{ flexShrink: 0 }}>
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <div>
              <div style={{ fontSize: "22px", fontWeight: "800", color: "#FFFFFF", fontFamily: "Space Grotesk, sans-serif" }}>180+</div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.7)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>Happy Clients</div>
            </div>
          </div>

          {/* Stat 4 */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Outline Skyscraper / Professional Building Icon */}
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="1.5" style={{ flexShrink: 0 }}>
              <rect x="4" y="2" width="16" height="20" rx="2" />
              <line x1="9" y1="6" x2="9" y2="6" />
              <line x1="15" y1="6" x2="15" y2="6" />
              <line x1="9" y1="11" x2="9" y2="11" />
              <line x1="15" y1="11" x2="15" y2="11" />
              <line x1="9" y1="16" x2="9" y2="16" />
              <line x1="15" y1="16" x2="15" y2="16" />
            </svg>
            <div>
              <div style={{ fontSize: "22px", fontWeight: "800", color: "#FFFFFF", fontFamily: "Space Grotesk, sans-serif" }}>350+</div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.7)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>Skilled Professionals</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
