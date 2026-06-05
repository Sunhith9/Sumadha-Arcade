import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Home, Building2, Wrench } from "lucide-react";
import React from "react";

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties }>> = {
  Home: Home,
  Building2: Building2,
  Wrench: Wrench,
};

const serviceData: Record<string, {
  title: string; icon: string; color: string;
  overview: string;
  features: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
}> = {
  residential: {
    title: "Residential Construction",
    icon: "Home",
    color: "var(--gold)",
    overview: "Our residential construction services encompass the complete lifecycle of building your dream home — from land analysis and architectural design through to interior finishes and handover. We specialize in luxury villas, custom homes, apartment complexes, and gated communities.",
    features: ["Custom floor plan development", "Premium material selection", "3D visualization and walkthroughs", "Vastu-compliant design options", "Smart home integration", "Landscaping and exterior design", "Interior fit-out services", "Post-construction warranty"],
    benefits: ["Dedicated project manager for your home", "Transparent pricing with no hidden costs", "On-time delivery commitment", "Quality materials from certified suppliers", "5-year structural warranty"],
    faqs: [
      { q: "How long does it take to build a house?", a: "Typically 10–14 months for a custom home depending on size and complexity." },
      { q: "Do you offer design services?", a: "Yes, we have an in-house architecture and design team." },
      { q: "What is included in your quote?", a: "All structural and civil works, electrical, plumbing, flooring, paint, and woodwork." },
    ],
  },
  commercial: {
    title: "Commercial Construction",
    icon: "Building2",
    color: "var(--gold)",
    overview: "We design and construct world-class commercial spaces — from corporate headquarters and office parks to retail centers, hotels, and mixed-use developments. Our commercial projects are built to international standards with full compliance to local building codes.",
    features: ["High-rise and multi-floor construction", "LEED and green building certification", "Advanced MEP systems", "Fire safety and compliance", "Facade engineering", "Parking structures", "Data center and server room construction", "Commercial kitchen facilities"],
    benefits: ["Expert team with 15+ years commercial experience", "Fast-track delivery options available", "Full design-build capability", "Competitive pricing through bulk procurement", "Post-handover facility management support"],
    faqs: [
      { q: "Can you handle large commercial projects?", a: "Yes, we have delivered projects up to 5 lakh sq.ft in size." },
      { q: "Do you manage all sub-contractors?", a: "Yes, we manage the entire supply chain and all sub-contractors." },
      { q: "What certifications do you hold?", a: "ISO 9001:2015, OHSAS 18001, and various state construction certifications." },
    ],
  },
};

const defaultService = {
  title: "Construction Service",
  icon: "Wrench",
  color: "var(--gold)",
  overview: "Sumadha Arcade provides comprehensive construction services tailored to your specific needs, delivered with excellence and precision.",
  features: ["Expert engineering team", "Premium materials", "Transparent pricing", "On-time delivery", "Quality assurance", "Post-construction support"],
  benefits: ["15+ years of experience", "500+ completed projects", "ISO certified processes", "98% client satisfaction"],
  faqs: [
    { q: "How do I get started?", a: "Contact us for a free consultation and we'll guide you through the entire process." },
    { q: "Do you provide warranties?", a: "Yes, we provide structural warranties on all our construction work." },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceData[slug];
  return {
    title: service ? service.title : "Construction Service",
    description: `Learn about Sumadha Arcade's ${service?.title ?? "construction"} services in Hyderabad.`,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceData[slug] || { ...defaultService, title: slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) };
  const IconComponent = iconMap[service.icon] || Wrench;

  return (
    <div style={{ background: "var(--navy-dark)", minHeight: "100vh" }}>
      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg, var(--navy-dark), var(--navy))", padding: "160px 0 80px", position: "relative", overflow: "hidden" }}>
        <div className="cad-grid" style={{ position: "absolute", inset: 0, opacity: 0.5 }} />
        <div className="container-custom" style={{ position: "relative", zIndex: 1 }}>
          <nav style={{ marginBottom: "24px" }}>
            <span style={{ color: "var(--slate-gray)", fontSize: "13px", fontFamily: "Inter, sans-serif" }}>
              <Link href="/" style={{ color: "var(--gold)", textDecoration: "none" }}>Home</Link>
              {" → "}
              <Link href="/services" style={{ color: "var(--gold)", textDecoration: "none" }}>Services</Link>
              {" → "}
              <span style={{ color: "var(--white)" }}>{service.title}</span>
            </span>
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "24px" }}>
            <IconComponent size={48} color="var(--gold)" style={{ flexShrink: 0 }} />
            <div>
              <h1 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: "900", fontFamily: "Playfair Display, serif", color: "var(--white)", lineHeight: "1.1" }}>
                {service.title}
              </h1>
              <p style={{ color: "var(--gold)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", fontWeight: "600", letterSpacing: "2px", textTransform: "uppercase", marginTop: "8px" }}>
                Premium Construction Service
              </p>
            </div>
          </div>
          <p style={{ color: "var(--slate-gray)", fontSize: "16px", maxWidth: "680px", lineHeight: "1.8", fontFamily: "Inter, sans-serif", marginBottom: "32px" }}>
            {service.overview}
          </p>
          <Link href="/contact" className="btn-primary" style={{ fontSize: "16px" }}>
            Get Free Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "80px 0", borderTop: "1px solid var(--border-color)" }}>
        <div className="container-custom">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "40px" }}>
            <div>
              <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: "800", fontFamily: "Playfair Display, serif", color: "var(--white)", marginBottom: "24px" }}>
                What&apos;s Included
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {service.features.map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <CheckCircle2 size={16} color="var(--gold)" style={{ flexShrink: 0 }} />
                    <span style={{ color: "var(--white)", fontSize: "15px", fontFamily: "Inter, sans-serif", opacity: 0.85 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: "800", fontFamily: "Playfair Display, serif", color: "var(--white)", marginBottom: "24px" }}>
                Why Choose Us
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {service.benefits.map((b, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--gold)", flexShrink: 0 }} />
                    <span style={{ color: "var(--white)", fontSize: "15px", fontFamily: "Inter, sans-serif", opacity: 0.85 }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section style={{ padding: "80px 0", background: "var(--navy)", borderTop: "1px solid var(--border-color)" }}>
        <div className="container-custom" style={{ maxWidth: "720px" }}>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: "800", fontFamily: "Playfair Display, serif", color: "var(--white)", marginBottom: "32px", textAlign: "center" }}>
            Frequently Asked Questions
          </h2>
          {service.faqs.map((faq, i) => (
            <div key={i} style={{ padding: "24px", background: "var(--navy-dark)", border: "1px solid var(--border-color)", borderRadius: "4px", marginBottom: "16px" }}>
              <h3 style={{ color: "var(--gold)", fontSize: "16px", fontWeight: "700", fontFamily: "Playfair Display, serif", marginBottom: "10px" }}>{faq.q}</h3>
              <p style={{ color: "var(--slate-gray)", fontSize: "14px", fontFamily: "Inter, sans-serif", lineHeight: "1.7" }}>{faq.a}</p>
            </div>
          ))}
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link href="/contact" className="btn-primary">
              Get a Free Consultation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
