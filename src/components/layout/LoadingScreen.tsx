"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("FOUNDATION");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        const next = prev + Math.random() * 8 + 3;
        if (next < 25) setStage("EXCAVATION & PILING");
        else if (next < 55) setStage("STRUCTURAL STEEL ERECTION");
        else if (next < 80) setStage("CONCRETE SLAB CASTING");
        else setStage("ARCHITECTURAL FINISHING");
        return next;
      });
    }, 70);
    return () => clearInterval(timer);
  }, [mounted]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            background: "#F9FAF9",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            gap: "24px",
            overflow: "hidden",
            pointerEvents: loading ? "auto" : "none",
          }}
        >
          {/* CAD Grid Background */}
          <div 
            className="cad-grid"
            style={{ 
              position: "absolute", 
              inset: 0, 
              opacity: 0.75,
              pointerEvents: "none" 
            }} 
          />

          {/* Technical Drawing Border & Coordinates */}
          <div style={{
            position: "absolute",
            inset: "20px",
            border: "1px solid rgba(15, 81, 50, 0.1)",
            pointerEvents: "none",
            display: "flex",
            justifyContent: "space-between",
            padding: "10px",
            fontSize: "9px",
            fontFamily: "Space Grotesk, monospace",
            color: "rgba(15, 81, 50, 0.4)",
            textTransform: "uppercase",
            letterSpacing: "1px"
          }}>
            <div>SYS_REF: IND-HYD-0042 // LAT: 17.4241 N</div>
            <div>ALT: +542.4m // GRID_SEC: B-12</div>
          </div>

          {/* Assembling Skyscraper SVG */}
          <div style={{ position: "relative", width: "160px", height: "180px", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
            <svg width="120" height="160" viewBox="0 0 120 160" fill="none" style={{ position: "relative", zIndex: 2 }}>
              {/* Ground level */}
              <motion.line
                x1="10" y1="150" x2="110" y2="150"
                stroke="var(--gold)" strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4 }}
              />

              {/* Crane Structure */}
              <g opacity={progress > 10 ? 0.35 : 0}>
                {/* Crane tower */}
                <line x1="95" y1="150" x2="95" y2="20" stroke="var(--slate-gray)" strokeWidth="1.5" strokeDasharray="3 3" />
                {/* Crane jib */}
                <line x1="60" y1="20" x2="110" y2="20" stroke="var(--slate-gray)" strokeWidth="1.5" />
                {/* Crane counterweight */}
                <rect x="100" y="16" width="10" height="8" fill="var(--slate-gray)" />
                {/* Crane hook line lifting building */}
                <motion.line 
                  x1="75" y1="20" x2="75" y2="80" 
                  stroke="var(--gold)" 
                  strokeWidth="1"
                  animate={{ y2: [40, 90, 40] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
              </g>

              {/* SKYSCRAPER ASSEMBLY */}
              {/* Floor 1 (Foundation) */}
              <motion.rect
                x="30" y="125" width="50" height="25"
                stroke="var(--gold)" strokeWidth="2"
                fill="rgba(15, 81, 50, 0.05)"
                initial={{ scaleY: 0, originY: 1 }}
                animate={{ scaleY: progress > 15 ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
              {/* Floor 2 */}
              <motion.rect
                x="30" y="100" width="50" height="25"
                stroke="var(--gold)" strokeWidth="2"
                fill="rgba(15, 81, 50, 0.08)"
                initial={{ scaleY: 0, originY: 1 }}
                animate={{ scaleY: progress > 35 ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
              {/* Floor 3 */}
              <motion.rect
                x="30" y="75" width="50" height="25"
                stroke="var(--gold)" strokeWidth="2"
                fill="rgba(15, 81, 50, 0.12)"
                initial={{ scaleY: 0, originY: 1 }}
                animate={{ scaleY: progress > 55 ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
              {/* Roof Structure / Spire */}
              <motion.path
                d="M30 75 L 55 45 L 80 75"
                stroke="var(--gold)" strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: progress > 75 ? 1 : 0 }}
                transition={{ duration: 0.4 }}
              />
              <motion.line
                x1="55" y1="45" x2="55" y2="25"
                stroke="var(--gold)" strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: progress > 85 ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />

              {/* Grid / CAD alignment helpers */}
              <g stroke="rgba(15, 81, 50, 0.2)" strokeWidth="0.5">
                {progress > 20 && <line x1="20" y1="125" x2="90" y2="125" strokeDasharray="2 2" />}
                {progress > 40 && <line x1="20" y1="100" x2="90" y2="100" strokeDasharray="2 2" />}
                {progress > 60 && <line x1="20" y1="75" x2="90" y2="75" strokeDasharray="2 2" />}
              </g>
            </svg>
          </div>

          {/* Logo & Technical Details */}
          <div style={{ textAlign: "center", zIndex: 2 }}>
            <h1
              style={{
                fontSize: "26px",
                fontWeight: "800",
                letterSpacing: "1px",
                fontFamily: "Playfair Display, serif",
                color: "var(--gold)",
                marginBottom: "4px"
              }}
            >
              Sumadha Arcade
            </h1>
            <p style={{ color: "var(--slate-gray)", fontSize: "10px", letterSpacing: "5px", textTransform: "uppercase", fontFamily: "Space Grotesk, sans-serif" }}>
              Engineering Precision
            </p>
          </div>

          {/* Loader bar and progress */}
          <div style={{ width: "240px", zIndex: 2 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "10px", fontFamily: "Space Grotesk, monospace", color: "var(--gold)" }}>
              <span>{stage}</span>
              <span>{Math.min(Math.round(progress), 100)}%</span>
            </div>
            <div
              style={{
                height: "2px",
                background: "rgba(15, 81, 50, 0.1)",
                borderRadius: "1px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  background: "var(--gold)",
                  width: `${Math.min(progress, 100)}%`,
                  transition: "width 0.08s linear",
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
