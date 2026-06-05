"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, Clock, Mail, ArrowRight } from "lucide-react";

const LinkedInIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ display: "block" }}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const FacebookIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ display: "block" }}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const InstagramIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const YoutubeIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ display: "block" }}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon fill="white" points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02"/>
  </svg>
);


const navLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "SERVICES", href: "/services" },
  { label: "PROJECTS", href: "/projects" },
  { label: "CAREERS", href: "/careers" },
  { label: "BLOG", href: "/blog" },
  { label: "CONTACT US", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("HOME");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMobileOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }
    const handleScrollActive = () => {
      const sections = [
        { id: "hero", label: "HOME" },
        { id: "about-preview", label: "ABOUT US" },
        { id: "services", label: "SERVICES" },
        { id: "projects", label: "PROJECTS" },
        { id: "cta", label: "CONTACT US" },
      ];
      let currentActive = "HOME";
      // Trigger section change when it reaches 1/3 down the screen
      const offset = window.innerHeight / 3; 
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            currentActive = section.label;
          }
        }
      }
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (isAtBottom) currentActive = "PROJECTS";
      setActiveSection(currentActive);
    };
    window.addEventListener("scroll", handleScrollActive, { passive: true });
    handleScrollActive();
    return () => window.removeEventListener("scroll", handleScrollActive);
  }, [pathname]);

  const isLinkActive = (linkHref: string, linkLabel: string) => {
    if (pathname === "/") {
      return activeSection === linkLabel;
    }
    return pathname === linkHref;
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname === "/") {
      let targetId = "";
      if (href === "/") targetId = "hero";
      else if (href === "/about") targetId = "about-preview";
      else if (href === "/services") targetId = "services";
      else if (href === "/projects") targetId = "projects";
      else if (href === "/contact") targetId = "cta";

      if (targetId) {
        const el = document.getElementById(targetId);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth" });
          setMobileOpen(false);
        }
      }
    }
  };


  return (
    <>
      {/* Top Contact Strip Bar */}
      <div
        style={{
          background: "#1A1A1A",
          color: "rgba(255, 255, 255, 0.8)",
          fontSize: "12px",
          fontFamily: "Space Grotesk, sans-serif",
          height: "40px",
          display: "flex",
          alignItems: "center",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          position: "relative",
          zIndex: 910,
        }}
      >
        <div className="container-custom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          {/* Left strip text */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" style={{ transform: "translateY(-0.5px)" }}>
              <path d="M3 21h18M9 21V9l3-3 3 3v12M8 12h2M14 12h2" />
            </svg>
            <span>Building Excellence. Creating Tomorrow.</span>
          </div>

          {/* Right strip info */}
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }} className="hidden md:flex">
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Clock size={12} color="var(--gold)" />
              Mon - Sat: 9:00 AM - 6:00 PM
            </span>
            <a href="tel:+919876543210" style={{ display: "flex", alignItems: "center", gap: "6px", color: "inherit", textDecoration: "none" }}>
              <Phone size={12} color="var(--gold)" />
              +91 98765 43210
            </a>
            <a href="mailto:info@sumadhaarcade.com" style={{ display: "flex", alignItems: "center", gap: "6px", color: "inherit", textDecoration: "none" }}>
              <Mail size={12} color="var(--gold)" />
              info@sumadhaarcade.com
            </a>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderLeft: "1px solid rgba(255,255,255,0.15)", paddingLeft: "16px" }}>
              <a href="#" style={{ color: "inherit", display: "inline-flex", alignItems: "center" }} aria-label="LinkedIn"><LinkedInIcon size={13} /></a>
              <a href="#" style={{ color: "inherit", display: "inline-flex", alignItems: "center" }} aria-label="Instagram"><InstagramIcon size={13} /></a>
              <a href="#" style={{ color: "inherit", display: "inline-flex", alignItems: "center" }} aria-label="Facebook"><FacebookIcon size={13} /></a>
              <a href="#" style={{ color: "inherit", display: "inline-flex", alignItems: "center" }} aria-label="YouTube"><YoutubeIcon size={13} /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        style={{
          position: "fixed",
          top: scrolled ? 0 : "40px",
          left: 0,
          right: 0,
          width: "100%",
          zIndex: 900,
          transition: "all 0.3s ease",
          background: scrolled ? "rgba(255, 255, 255, 0.98)" : "#FFFFFF",
          borderBottom: "1px solid var(--border-color)",
          boxShadow: scrolled ? "0 10px 30px rgba(15, 81, 50, 0.05)" : "none",
        }}
      >
        <div className="container-custom">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "80px" }}>
            {/* Logo */}
            <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "12px" }}>
              {/* 3D Isometric Green Tower Logo SVG */}
              <svg width="38" height="38" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
                <path d="M6 14L14 10V28L6 32V14Z" fill="#0F5132" />
                <path d="M14 10L18 12V30L14 28V10Z" fill="#198754" />
                <path d="M12 8L20 4V24L12 28V8Z" fill="#0A3822" opacity="0.9" />
                <path d="M20 4L24 6V26L20 24V4Z" fill="#0F5132" />
                <path d="M18 18L26 14V28L18 32V18Z" fill="#198754" />
                <path d="M26 14L30 16V30L26 28V14Z" fill="#2E7D32" />
              </svg>
              <div>
                <div
                  style={{
                    fontSize: "20px",
                    fontWeight: "800",
                    color: "var(--white)",
                    fontFamily: "Inter, sans-serif",
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                    lineHeight: 1,
                  }}
                >
                  Sumadha Arcade
                </div>
                <div
                  style={{
                    fontSize: "9px",
                    color: "var(--gold)",
                    letterSpacing: "1.2px",
                    textTransform: "uppercase",
                    fontFamily: "Space Grotesk, sans-serif",
                    fontWeight: "700",
                    marginTop: "3px",
                  }}
                >
                  Construction & Infrastructure
                </div>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div
              style={{ display: "flex", alignItems: "center", gap: "8px" }}
              className="hidden lg:flex"
            >
              {navLinks.map((link) => {
                const active = isLinkActive(link.href, link.label);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    style={{
                      display: "block",
                      padding: "8px 16px",
                      color: active ? "var(--gold)" : "var(--white)",
                      fontWeight: "700",
                      fontSize: "13px",
                      textDecoration: "none",
                      transition: "all 0.2s ease",
                      position: "relative",
                      letterSpacing: "0.5px",
                      whiteSpace: "nowrap",
                    }}
                    onMouseEnter={(e) => {
                      if (!isLinkActive(link.href, link.label)) {
                        (e.currentTarget as HTMLElement).style.color = "var(--gold)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isLinkActive(link.href, link.label)) {
                        (e.currentTarget as HTMLElement).style.color = "var(--white)";
                      }
                    }}
                  >
                    {link.label}
                    {active && (
                      <div
                        style={{
                          position: "absolute",
                          bottom: "-4px",
                          left: "16px",
                          right: "16px",
                          height: "2px",
                          background: "var(--gold)",
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* CTA + Mobile Trigger */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Link
                href="/contact"
                className="btn-primary"
                style={{
                  padding: "12px 28px",
                  fontSize: "12px",
                  letterSpacing: "1px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                Get A Quote <ArrowRight size={14} />
              </Link>
              
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  border: "1px solid var(--border-color)",
                  background: "#FFFFFF",
                  color: "var(--white)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(15, 81, 50, 0.06)",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--gold)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border-color)")}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            bottom: 0,
            width: "320px",
            background: "var(--navy-dark)",
            borderLeft: "1px solid var(--border-color)",
            zIndex: 950,
            padding: "96px 24px 32px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            overflowY: "auto",
            boxShadow: "-10px 0 30px rgba(15, 81, 50, 0.05)",
          }}
        >
          {navLinks.map((link) => {
            const active = isLinkActive(link.href, link.label);
            return (
              <div key={link.label}>
                <Link
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  style={{
                    display: "block",
                    padding: "12px 16px",
                    color: active ? "var(--gold)" : "var(--white)",
                    fontSize: "15px",
                    fontWeight: "600",
                    textDecoration: "none",
                    borderRadius: "4px",
                    background: active ? "rgba(15, 81, 50, 0.05)" : "transparent",
                    borderLeft: active ? "3px solid var(--gold)" : "3px solid transparent",
                  }}
                >
                  {link.label}
                </Link>
              </div>
            );
          })}
          <div style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <Link
              href="/contact"
              className="btn-primary"
              style={{ justifyContent: "center", padding: "12px 24px" }}
            >
              Get Free Quote
            </Link>
            <a
              href="tel:+919876543210"
              className="btn-outline"
              style={{ justifyContent: "center", padding: "11px 24px" }}
            >
              <Phone size={14} /> Call Us
            </a>
          </div>
        </div>
      )}

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            zIndex: 940,
          }}
        />
      )}
    </>
  );
}
