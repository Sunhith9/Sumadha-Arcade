"use client";
import Link from "next/link";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";

export default function CTASection() {
  return (
    <section
      id="cta"
      style={{
        position: "relative",
        padding: "100px 0",
        background: "linear-gradient(135deg, #070F18 0%, #0F1F30 100%)",
        borderTop: "1px solid rgba(197, 168, 92, 0.15)",
        borderBottom: "1px solid rgba(197, 168, 92, 0.15)",
      }}
    >
      {/* Subtle background architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(197, 168, 92, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(197, 168, 92, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <div className="container-custom" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            padding: "6px 16px",
            background: "rgba(197, 168, 92, 0.08)",
            border: "1px solid rgba(197, 168, 92, 0.25)",
            borderRadius: "2px",
            marginBottom: "28px",
          }}
        >
          <div style={{ width: "6px", height: "6px", background: "#C5A85C", borderRadius: "50%" }} />
          <span
            style={{
              color: "#C5A85C",
              fontSize: "12px",
              fontWeight: "700",
              letterSpacing: "2px",
              fontFamily: "Space Grotesk, sans-serif",
              textTransform: "uppercase",
            }}
          >
            Start Your Project Today
          </span>
        </div>

        <h2
          style={{
            fontSize: "clamp(2rem, 5vw, 3.8rem)",
            fontWeight: "800",
            lineHeight: "1.2",
            marginBottom: "20px",
            fontFamily: "Playfair Display, serif",
          }}
        >
          Ready to Begin Your <span className="text-gold-gradient">Next Construction?</span>
        </h2>

        <p
          style={{
            color: "#8A9CAE",
            fontSize: "clamp(15px, 2vw, 17px)",
            maxWidth: "600px",
            margin: "0 auto 40px",
            lineHeight: "1.7",
          }}
        >
          Partner with Hyderabad&apos;s leading civil engineering team. Let&apos;s arrange a consultation to draft a preliminary budget plan.
        </p>

        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "56px",
          }}
        >
          <Link href="/contact" className="btn-primary">
            Request Free Quote <ArrowRight size={16} />
          </Link>
          <Link href="/contact" className="btn-outline">
            Contact Us
          </Link>
        </div>

        {/* Contact Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "40px",
            flexWrap: "wrap",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            paddingTop: "40px",
          }}
        >
          {[
            { icon: Phone, label: "Call Us", value: "+91 98765 43210", href: "tel:+919876543210" },
            { icon: Mail, label: "Email Us", value: "info@sumadhaarcade.com", href: "mailto:info@sumadhaarcade.com" },
            { icon: MapPin, label: "Visit Us", value: "B.N Reddy Nagar, Hyderabad", href: "/contact" },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <a
                key={i}
                href={item.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  textDecoration: "none",
                  transition: "transform 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "4px",
                    background: "rgba(197, 168, 92, 0.08)",
                    border: "1px solid rgba(197, 168, 92, 0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#C5A85C",
                  }}
                >
                  <Icon size={18} />
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ color: "#8A9CAE", fontSize: "11px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", textTransform: "uppercase" }}>
                    {item.label}
                  </div>
                  <div style={{ color: "#FFFFFF", fontSize: "14px", fontWeight: "600" }}>
                    {item.value}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
