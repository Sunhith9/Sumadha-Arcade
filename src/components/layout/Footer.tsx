"use client";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

// Social media SVG icons
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const YouTubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon fill="white" points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02"/>
  </svg>
);

const services = [
  "Residential Construction",
  "Commercial Construction",
  "Industrial Construction",
  "Infrastructure Development",
  "Renovation & Remodeling",
  "Architecture & Design",
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Projects", href: "/projects" },
  { label: "Latest News / Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--navy)",
        borderTop: "1px solid var(--border-color)",
        padding: "80px 0 30px",
        color: "var(--slate-gray)",
        position: "relative",
      }}
    >
      {/* Subtle CAD markings on footer */}
      <div style={{
        position: "absolute",
        top: "12px",
        right: "32px",
        fontSize: "8px",
        fontFamily: "Space Grotesk, monospace",
        opacity: 0.35,
        color: "var(--gold)"
      }}>
        SUMADHA_ARCADE_DET_GRID // REV: 2026.6
      </div>

      <div className="container-custom">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "48px",
            marginBottom: "60px",
          }}
        >
          {/* Company Column */}
          <div>
            <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <div
                style={{
                  width: "38px",
                  height: "38px",
                  background: "var(--gold)",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                  fontWeight: "800",
                  color: "#C5A85C",
                  fontFamily: "Playfair Display, serif",
                }}
              >
                S
              </div>
              <div>
                <div style={{ fontSize: "18px", fontWeight: "700", color: "var(--white)", fontFamily: "Playfair Display, serif", lineHeight: 1.1 }}>
                  Sumadha
                </div>
                <div style={{ fontSize: "10px", color: "var(--gold)", letterSpacing: "3px", textTransform: "uppercase", fontFamily: "Space Grotesk, sans-serif", fontWeight: "600" }}>
                  Arcade
                </div>
              </div>
            </Link>
            <p style={{ fontSize: "14px", lineHeight: "1.7", marginBottom: "24px" }}>
              Building Hyderabad&apos;s landmark structures with quality engineering, premium craftsmanship, and absolute reliability.
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              {[
                { icon: <LinkedInIcon />, href: "#", label: "LinkedIn" },
                { icon: <FacebookIcon />, href: "#", label: "Facebook" },
                { icon: <InstagramIcon />, href: "#", label: "Instagram" },
                { icon: <YouTubeIcon />, href: "#", label: "YouTube" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "4px",
                    border: "1px solid var(--border-color)",
                    color: "var(--gold)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.3s ease",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--gold)";
                    (e.currentTarget as HTMLElement).style.color = "#FFFFFF";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                    (e.currentTarget as HTMLElement).style.color = "var(--gold)";
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 style={{ color: "var(--white)", fontSize: "16px", fontWeight: "700", marginBottom: "24px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Company
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {companyLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  style={{
                    color: "var(--slate-gray)",
                    fontSize: "14px",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--slate-gray)")}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 style={{ color: "var(--white)", fontSize: "16px", fontWeight: "700", marginBottom: "24px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Services
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {services.map((service) => (
                <Link
                  key={service}
                  href={`/services/${service.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                  style={{
                    color: "var(--slate-gray)",
                    fontSize: "14px",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--slate-gray)")}
                >
                  {service}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info Column */}
          <div>
            <h4 style={{ color: "var(--white)", fontSize: "16px", fontWeight: "700", marginBottom: "24px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Contact Details
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "14px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <MapPin size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>Plot no. 338, Vanasthalipuram Rd, B.N Reddy Nagar, Hyderabad, Telangana 500070</span>
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <Phone size={16} color="var(--gold)" style={{ flexShrink: 0 }} />
                <a href="tel:+919876543210" style={{ color: "var(--slate-gray)", textDecoration: "none" }}>+91 98765 43210</a>
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <Mail size={16} color="var(--gold)" style={{ flexShrink: 0 }} />
                <a href="mailto:info@sumadhaarcade.com" style={{ color: "var(--slate-gray)", textDecoration: "none" }}>info@sumadhaarcade.com</a>
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <Clock size={16} color="var(--gold)" style={{ flexShrink: 0 }} />
                <span>Mon – Sat: 9:00 AM – 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: "100%", height: "1px", background: "var(--border-color)", marginBottom: "30px" }} />

        {/* Bottom Area */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
            fontSize: "13px",
          }}
        >
          <div>
            &copy; {new Date().getFullYear()} Sumadha Arcade. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: "24px" }}>
            <Link href="/privacy" style={{ color: "var(--slate-gray)", textDecoration: "none" }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: "var(--slate-gray)", textDecoration: "none" }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
