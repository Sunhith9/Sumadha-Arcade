"use client";
import Link from "next/link";
import { ArrowRight, Award, Target, Compass, Eye, Heart } from "lucide-react";

const timeline = [
  { year: "2009", title: "Company Founded", desc: "Sumadha Arcade established in Hyderabad with a vision to deliver quality engineering." },
  { year: "2012", title: "First Commercial Build", desc: "Successfully delivered our first major commercial office complex, earning state credibility." },
  { year: "2015", title: "ISO 9001 Certified", desc: "Achieved ISO 9001:2015 certification, validating our construction management quality." },
  { year: "2017", title: "100 Projects Milestone", desc: "Successfully handed over 100 completed projects across Hyderabad." },
  { year: "2019", title: "Expansion & Infrastructure", desc: "Expanded our workforce to 80+ professionals and entered state infrastructure works." },
  { year: "2021", title: "Engineering Excellence Award", desc: "Received structural engineering recognition awards for design safety." },
  { year: "2023", title: "400 Projects Milestone", desc: "Delivered 400+ builds with consistent schedule adherence and budget controls." },
  { year: "2024", title: "Turnkey BIM Integration", desc: "Established integrated Building Information Modelling (BIM) operational pathways." },
];

const values = [
  { icon: Award, title: "Quality First", desc: "Strict adherence to Indian Standard (IS) materials and building codes." },
  { icon: Target, title: "Client Focus", desc: "Structured weekly reporting and collaborative decision alignments." },
  { icon: Eye, title: "Transparency", desc: "Clear line-item costings with no hidden clauses or margins." },
  { icon: Heart, title: "Civil Safety", desc: "Zero-accident site safety policies and full labor compliance." },
];

const team = [
  { name: "Ramesh Sumadha", role: "Founder & Managing Director", initials: "RS" },
  { name: "Priya Venkataraman", role: "Chief Architect", initials: "PV" },
  { name: "Suresh Naidu", role: "Head of Engineering", initials: "SN" },
  { name: "Kavitha Reddy", role: "Project Director", initials: "KR" },
  { name: "Arun Sharma", role: "Head of Finance", initials: "AS" },
  { name: "Nandini Rao", role: "Head of Interior Design", initials: "NR" },
];

export default function AboutPage() {
  return (
    <div style={{ background: "var(--navy-dark)", minHeight: "100vh", color: "var(--white)" }}>
      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(135deg, var(--navy-dark), var(--navy))",
          padding: "160px 0 100px",
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <div className="cad-grid" style={{ position: "absolute", inset: 0, opacity: 0.5 }} />
        <div className="container-custom" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>Who We Are</div>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: "800", fontFamily: "Playfair Display, serif", marginBottom: "20px", lineHeight: "1.1" }}>
            About <span className="text-gold-gradient">Sumadha Arcade</span>
          </h1>
          <p style={{ color: "var(--slate-gray)", fontSize: "17px", maxWidth: "600px", margin: "0 auto", lineHeight: "1.8" }}>
            Building landmarks, securing trust, and executing high-value civil contracts across Telangana.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "60px", alignItems: "center" }}>
            <div>
              <div className="section-label">Our Journey</div>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.6rem)", fontWeight: "800", fontFamily: "Playfair Display, serif", marginBottom: "20px", lineHeight: "1.2" }}>
                Built on <span className="text-gold-gradient">Engineering Quality</span>
              </h2>
              <div className="divider-gold-left" />
              {[
                "Founded in 2009 by Ramesh Sumadha, Sumadha Arcade has evolved from a local residential contractor into a full-scale corporate infrastructure provider in Hyderabad.",
                "Today, we manage multi-floor residential apartments, grade-A commercial complexes, pre-engineered industrial warehouses, and public utility assets.",
                "Our execution workflow integrates safety controls, certified material logistics, and experienced site managers to deliver project handovers on schedule.",
              ].map((para, i) => (
                <p key={i} style={{ color: "var(--slate-gray)", fontSize: "15px", lineHeight: "1.8", marginBottom: "16px" }}>{para}</p>
              ))}
              <Link href="/contact" className="btn-primary" style={{ marginTop: "16px" }}>
                Work With Us <ArrowRight size={16} />
              </Link>
            </div>

            {/* Grid Stats */}
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                {[
                  { value: "500+", label: "Projects Completed" },
                  { value: "15+", label: "Years Experience" },
                  { value: "1200+", label: "Satisfied Clients" },
                  { value: "80+", label: "Licensed Engineers" },
                  { value: "98%", label: "On-Time Ratio" },
                  { value: "4", label: "State ISO Certifications" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "28px 20px",
                      background: "var(--navy)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "4px",
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: "2.4rem", fontWeight: "800", color: "var(--gold)", fontFamily: "Space Grotesk, sans-serif", lineHeight: 1, marginBottom: "8px" }}>
                      {stat.value}
                    </div>
                    <div style={{ color: "var(--slate-gray)", fontSize: "13px", fontWeight: "500" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding" style={{ background: "var(--navy)", borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)" }}>
        <div className="container-custom">
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Company Framework</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.6rem)", fontWeight: "800", fontFamily: "Playfair Display, serif" }}>
              Mission & <span className="text-gold-gradient">Corporate Vision</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px", marginBottom: "56px" }}>
            {[
              {
                icon: Target,
                title: "Our Mission",
                text: "To execute landmark building contracts with premium quality, complete cost accountability, and rigid adherence to engineering timelines.",
              },
              {
                icon: Compass,
                title: "Our Vision",
                text: "To be recognized as Telangana's most credible, safety-first construction firm, shaping public and private infrastructure for generations.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} style={{ padding: "36px", background: "var(--navy-dark)", border: "1px solid var(--border-color)", borderRadius: "4px" }}>
                  <div style={{ color: "var(--gold)", marginBottom: "20px" }}>
                    <Icon size={32} />
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: "700", color: "var(--white)", fontFamily: "Playfair Display, serif", marginBottom: "12px" }}>{item.title}</h3>
                  <p style={{ color: "var(--slate-gray)", fontSize: "14.5px", lineHeight: "1.7" }}>{item.text}</p>
                </div>
              );
            })}
          </div>

          {/* Core Values */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} style={{ padding: "28px", background: "var(--navy-light)", border: "1px solid var(--border-color)", borderRadius: "4px", textAlign: "center" }}>
                  <div style={{ marginBottom: "16px", display: "flex", justifyContent: "center", color: "var(--gold)" }}>
                    <Icon size={24} />
                  </div>
                  <h4 style={{ color: "var(--white)", fontWeight: "700", fontSize: "16px", marginBottom: "8px" }}>{v.title}</h4>
                  <p style={{ color: "var(--slate-gray)", fontSize: "13px", lineHeight: "1.5" }}>{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-custom">
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Company History</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.6rem)", fontWeight: "800", fontFamily: "Playfair Display, serif" }}>
              Our <span className="text-gold-gradient">Historical Track Record</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            {timeline.map((item, i) => (
              <div
                key={i}
                style={{
                  padding: "32px",
                  background: "var(--navy)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "4px",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "16px",
                    right: "16px",
                    fontSize: "36px",
                    fontWeight: "800",
                    color: "rgba(15, 81, 50, 0.08)",
                    fontFamily: "Space Grotesk, sans-serif",
                    lineHeight: 1,
                  }}
                >
                  {item.year}
                </div>
                <div style={{ fontSize: "14px", fontWeight: "700", color: "var(--gold)", marginBottom: "8px", fontFamily: "Space Grotesk, sans-serif" }}>
                  YEAR {item.year}
                </div>
                <h3 style={{ color: "var(--white)", fontSize: "17px", fontWeight: "700", fontFamily: "Playfair Display, serif", marginBottom: "10px" }}>{item.title}</h3>
                <p style={{ color: "var(--slate-gray)", fontSize: "13.5px", lineHeight: "1.6" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding" style={{ background: "var(--navy)", borderTop: "1px solid var(--border-color)" }}>
        <div className="container-custom">
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Executive Leadership</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.6rem)", fontWeight: "800", fontFamily: "Playfair Display, serif" }}>
              Meet Our <span className="text-gold-gradient">Management Board</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
            {team.map((member, i) => (
              <div
                key={i}
                className="corp-card"
                style={{
                  padding: "36px 24px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "4px",
                    background: "rgba(15, 81, 50, 0.08)",
                    border: "1px solid rgba(15, 81, 50, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                    fontSize: "20px",
                    fontWeight: "700",
                    color: "var(--gold)",
                    fontFamily: "Space Grotesk, sans-serif",
                  }}
                >
                  {member.initials}
                </div>
                <h3 style={{ color: "var(--white)", fontSize: "18px", fontWeight: "700", fontFamily: "Playfair Display, serif", marginBottom: "6px" }}>{member.name}</h3>
                <p style={{ color: "var(--slate-gray)", fontSize: "13px", fontWeight: "500", fontFamily: "Space Grotesk, sans-serif", textTransform: "uppercase", letterSpacing: "1px" }}>
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
