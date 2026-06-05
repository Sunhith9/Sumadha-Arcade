"use client";
import { useState, useRef } from "react";

const categories = ["ALL", "RESIDENTIAL", "COMMERCIAL", "INDUSTRIAL", "INFRASTRUCTURE"];

const projects = [
  {
    id: "1",
    title: "Premium Residential Complex",
    category: "Residential",
    location: "Hyderabad, Telangana",
    image: "/images/project_res.png"
  },
  {
    id: "2",
    title: "Corporate Office Building",
    category: "Commercial",
    location: "Hyderabad, Telangana",
    image: "/images/project_comm.png"
  },
  {
    id: "3",
    title: "Industrial Manufacturing Plant",
    category: "Industrial",
    location: "Vizag, Andhra Pradesh",
    image: "/images/project_ind.png"
  },
  {
    id: "4",
    title: "Highway Overpass Project",
    category: "Infrastructure",
    location: "Bengaluru, Karnataka",
    image: "/images/project_infra.png"
  }
];

const values = [
  {
    title: "Quality Assurance",
    desc: "We use the best materials and modern techniques to ensure superior quality.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    )
  },
  {
    title: "Safety First",
    desc: "We follow strict safety standards to protect our people and clients.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-3-3.87" stroke="none" />
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    )
  },
  {
    title: "On-Time Delivery",
    desc: "We value your time and always deliver projects as promised.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    )
  },
  {
    title: "Client Satisfaction",
    desc: "We prioritize our clients' needs and strive for 100% satisfaction.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    )
  },
  {
    title: "Experienced Team",
    desc: "Our skilled professionals bring expertise and dedication to every project.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    title: "Sustainable Approach",
    desc: "We build responsibly with a commitment to the environment.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 8.5C19.1 15 15 20 11 20z" />
        <path d="M19 2L9.8 11.2" />
      </svg>
    )
  }
];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const scrollRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeCategory === "ALL"
      ? projects
      : projects.filter((p) => p.category.toUpperCase() === activeCategory);

  const handleScrollNext = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <section
      id="projects"
      style={{
        background: "#F9FAF9",
        padding: "80px 0",
        borderTop: "1px solid var(--border-color)",
        position: "relative",
      }}
    >
      <div className="container-custom">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "40px",
          }}
          className="lg:grid-cols-12"
        >
          {/* Left Column: Featured Projects (Deep Forest Green Box) */}
          <div
            className="lg:col-span-7"
            style={{
              background: "#0A301D",
              borderRadius: "8px",
              padding: "48px 40px",
              display: "flex",
              flexDirection: "column",
              color: "#FFFFFF",
              overflow: "hidden",
              position: "relative",
              boxShadow: "0 10px 40px rgba(10, 48, 29, 0.15)"
            }}
          >
            {/* Tagline */}
            <span
              style={{
                fontSize: "11px",
                color: "#198754",
                fontWeight: "700",
                letterSpacing: "2px",
                textTransform: "uppercase",
                fontFamily: "Space Grotesk, sans-serif",
                marginBottom: "12px",
                display: "block"
              }}
            >
              FEATURED PROJECTS
            </span>

            {/* Title */}
            <h2
              style={{
                fontSize: "32px",
                fontWeight: "900",
                lineHeight: "1.2",
                fontFamily: "Playfair Display, serif",
                color: "#FFFFFF",
                marginBottom: "32px",
              }}
            >
              Projects That Define <span style={{ color: "#198754" }}>Excellence</span>
            </h2>

            {/* Category Filter Pills */}
            <div
              style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                marginBottom: "36px",
              }}
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "20px",
                    border: activeCategory === cat ? "1px solid #198754" : "1px solid rgba(255, 255, 255, 0.15)",
                    background: activeCategory === cat ? "#198754" : "transparent",
                    color: activeCategory === cat ? "#FFFFFF" : "rgba(255, 255, 255, 0.7)",
                    fontWeight: "700",
                    fontSize: "10px",
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    fontFamily: "Space Grotesk, sans-serif",
                    transition: "all 0.3s ease",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Horizontal Project Carousel Wrapper */}
            <div style={{ position: "relative", flexGrow: 1 }}>
              {/* Carousel Scroll Area */}
              <div
                ref={scrollRef}
                style={{
                  display: "flex",
                  gap: "20px",
                  overflowX: "auto",
                  scrollBehavior: "smooth",
                  paddingBottom: "16px",
                  scrollSnapType: "x mandatory",
                  scrollbarWidth: "none", // For Firefox
                  msOverflowStyle: "none", // For IE
                }}
                className="hide-scrollbar"
              >
                {filtered.map((project) => (
                  <div
                    key={project.id}
                    style={{
                      flex: "0 0 290px",
                      scrollSnapAlign: "start",
                      display: "flex",
                      flexDirection: "column",
                      background: "transparent",
                      transition: "transform 0.3s ease",
                    }}
                  >
                    {/* Project Image */}
                    <div
                      style={{
                        width: "100%",
                        height: "190px",
                        borderRadius: "6px",
                        overflow: "hidden",
                        marginBottom: "16px",
                        position: "relative",
                        border: "1px solid rgba(255, 255, 255, 0.08)"
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={project.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    {/* Project Metadata */}
                    <h3
                      style={{
                        fontSize: "15px",
                        fontWeight: "700",
                        color: "#FFFFFF",
                        fontFamily: "Inter, sans-serif",
                        marginBottom: "4px",
                      }}
                    >
                      {project.title}
                    </h3>
                    <span
                      style={{
                        fontSize: "12px",
                        color: "rgba(255, 255, 255, 0.6)",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {project.location}
                    </span>
                  </div>
                ))}
              </div>

              {/* Scroll Right Trigger Button (Circle Arrow) */}
              {filtered.length > 1 && (
                <button
                  onClick={handleScrollNext}
                  style={{
                    position: "absolute",
                    right: "0",
                    bottom: "28px",
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    background: "rgba(255, 255, 255, 0.05)",
                    color: "#FFFFFF",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.2s ease",
                    zIndex: 10,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#198754";
                    e.currentTarget.style.borderColor = "#198754";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)";
                  }}
                  aria-label="Next projects"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Why Choose Us (White Box) */}
          <div
            className="lg:col-span-5"
            style={{
              background: "#FFFFFF",
              borderRadius: "8px",
              padding: "40px 32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              border: "1px solid var(--border-color)",
              boxShadow: "0 10px 30px rgba(15, 81, 50, 0.02)"
            }}
          >
            {/* Tagline */}
            <span
              style={{
                fontSize: "11px",
                color: "var(--gold)",
                fontWeight: "700",
                letterSpacing: "2px",
                textTransform: "uppercase",
                fontFamily: "Space Grotesk, sans-serif",
                marginBottom: "12px",
                display: "block"
              }}
            >
              WHY CHOOSE US
            </span>

            {/* Title */}
            <h2
              style={{
                fontSize: "28px",
                fontWeight: "900",
                lineHeight: "1.2",
                fontFamily: "Playfair Display, serif",
                color: "var(--white)",
                marginBottom: "36px",
              }}
            >
              Committed to Excellence in Every Project
            </h2>

            {/* 6 Value Items Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "24px 20px",
              }}
              className="sm:grid-cols-2"
            >
              {values.map((val, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                  }}
                >
                  {/* Icon Wrapper */}
                  <div
                    style={{
                      color: "var(--gold)",
                      marginBottom: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    {val.icon}
                  </div>
                  {/* Title */}
                  <h3
                    style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      color: "var(--white)",
                      fontFamily: "Inter, sans-serif",
                      marginBottom: "6px",
                    }}
                  >
                    {val.title}
                  </h3>
                  {/* Description */}
                  <p
                    style={{
                      fontSize: "11.5px",
                      color: "var(--slate-gray)",
                      lineHeight: "1.6",
                      fontFamily: "Inter, sans-serif",
                      margin: 0
                    }}
                  >
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
