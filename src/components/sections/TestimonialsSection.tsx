"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar Reddy",
    title: "CEO, TechSolutions Pvt Ltd",
    avatar: "RK",
    rating: 5,
    text: "Sumadha Arcade delivered our corporate headquarters exactly as envisioned — on time and within budget. Their attention to detail and professional communication throughout the project was exceptional.",
    project: "Tech Hub Corporate Center",
  },
  {
    name: "Priya Sharma",
    title: "Homeowner, B.N Reddy Nagar",
    avatar: "PS",
    rating: 5,
    text: "Building our dream home with Sumadha Arcade was a wonderful experience. They took our ideas and turned them into reality with incredible craftsmanship. The quality of materials is outstanding.",
    project: "Custom Villa, B.N Reddy Nagar",
  },
  {
    name: "Venkat Narayana",
    title: "Managing Director, Venkat Industries",
    avatar: "VN",
    rating: 5,
    text: "The industrial facility Sumadha Arcade built for us exceeded all our expectations. They handled complex engineering challenges with expertise and delivered a world-class manufacturing plant.",
    project: "Industrial Manufacturing Plant",
  },
  {
    name: "Anitha Desai",
    title: "Property Developer",
    avatar: "AD",
    rating: 5,
    text: "We've worked with Sumadha Arcade on three residential projects now. Their consistency in quality, transparent pricing, and timely delivery keeps bringing us back. They are truly a premium partner.",
    project: "Green Valley Villas",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section
      id="testimonials"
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
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>
            Client Reviews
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
            What Our <span className="text-gold-gradient">Clients Say</span>
          </h2>
          <div className="divider-gold-center" />
          <p
            style={{
              color: "var(--slate-gray)",
              fontSize: "15px",
              maxWidth: "500px",
              margin: "0 auto",
              lineHeight: "1.7",
            }}
          >
            Verified testimonials from property developers, business owners, and homeowners.
          </p>
        </div>

        {/* Testimonial Panel */}
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div
            style={{
              background: "var(--navy)",
              border: "1px solid var(--border-color)",
              borderRadius: "4px",
              padding: "48px",
              position: "relative",
              boxShadow: "0 10px 30px rgba(15, 81, 50, 0.03)"
            }}
          >
            {/* Rating Stars */}
            <div style={{ display: "flex", gap: "4px", marginBottom: "24px" }}>
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} size={16} fill="var(--gold)" color="var(--gold)" />
              ))}
            </div>

            {/* Quote Body */}
            <p
              style={{
                color: "var(--white)",
                fontSize: "18px",
                lineHeight: "1.8",
                marginBottom: "32px",
                fontStyle: "italic",
                fontFamily: "Playfair Display, serif",
              }}
            >
              &ldquo;{testimonials[current].text}&rdquo;
            </p>

            {/* Profile Info Row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "4px",
                    background: "rgba(15, 81, 50, 0.05)",
                    border: "1px solid var(--border-color)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    fontWeight: "700",
                    color: "var(--gold)",
                    fontFamily: "Space Grotesk, sans-serif",
                  }}
                >
                  {testimonials[current].avatar}
                </div>
                <div>
                  <div style={{ color: "var(--white)", fontWeight: "700", fontSize: "15px" }}>
                    {testimonials[current].name}
                  </div>
                  <div style={{ color: "var(--slate-gray)", fontSize: "12.5px" }}>
                    {testimonials[current].title}
                  </div>
                </div>
              </div>

              <div>
                <span
                  style={{
                    padding: "6px 14px",
                    background: "rgba(15, 81, 50, 0.05)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "2px",
                    color: "var(--gold)",
                    fontSize: "12px",
                    fontWeight: "600",
                    fontFamily: "Space Grotesk, sans-serif",
                  }}
                >
                  {testimonials[current].project}
                </span>
              </div>
            </div>

            {/* Brackets */}
            <div style={{ position: "absolute", top: "16px", left: "16px", width: "16px", height: "16px", borderTop: "2px solid var(--gold)", borderLeft: "2px solid var(--gold)", opacity: 0.4 }} />
            <div style={{ position: "absolute", bottom: "16px", right: "16px", width: "16px", height: "16px", borderBottom: "2px solid var(--gold)", borderRight: "2px solid var(--gold)", opacity: 0.4 }} />
          </div>

          {/* Nav Controls */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "20px", marginTop: "32px" }}>
            <button
              onClick={prev}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "4px",
                background: "rgba(15, 81, 50, 0.05)",
                border: "1px solid var(--border-color)",
                color: "var(--gold)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--gold)";
                (e.currentTarget as HTMLElement).style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(15, 81, 50, 0.05)";
                (e.currentTarget as HTMLElement).style.color = "var(--gold)";
              }}
            >
              <ChevronLeft size={18} />
            </button>

            <div style={{ display: "flex", gap: "6px" }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  style={{
                    width: i === current ? "20px" : "8px",
                    height: "8px",
                    borderRadius: "4px",
                    background: i === current ? "var(--gold)" : "rgba(15, 81, 50, 0.15)",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "4px",
                background: "rgba(15, 81, 50, 0.05)",
                border: "1px solid var(--border-color)",
                color: "var(--gold)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--gold)";
                (e.currentTarget as HTMLElement).style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(15, 81, 50, 0.05)";
                (e.currentTarget as HTMLElement).style.color = "var(--gold)";
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
