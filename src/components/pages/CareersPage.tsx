"use client";
import { useState } from "react";
import { Send, Upload, ArrowRight, Award, TrendingUp, Users, DollarSign, Heart, Clock } from "lucide-react";

const openings = [
  { title: "Senior Civil Engineer", dept: "Engineering", type: "Full-time", exp: "5+ years", location: "Hyderabad" },
  { title: "Project Manager", dept: "Project Management", type: "Full-time", exp: "7+ years", location: "Hyderabad" },
  { title: "Architect", dept: "Design", type: "Full-time", exp: "3+ years", location: "Hyderabad" },
  { title: "Structural Engineer", dept: "Engineering", type: "Full-time", exp: "4+ years", location: "Hyderabad" },
  { title: "MEP Engineer", dept: "Engineering", type: "Full-time", exp: "3+ years", location: "Hyderabad" },
  { title: "Interior Designer", dept: "Design", type: "Full-time", exp: "2+ years", location: "Hyderabad" },
  { title: "Site Supervisor", dept: "Construction", type: "Full-time", exp: "3+ years", location: "Multiple Sites" },
  { title: "Business Development Manager", dept: "Sales", type: "Full-time", exp: "5+ years", location: "Hyderabad" },
];

const perks = [
  { icon: TrendingUp, title: "Career Growth", desc: "Clear promotion schedules and path logs." },
  { icon: Award, title: "Learning & Development", desc: "Certifications, courses, and structural engineering training." },
  { icon: Users, title: "Corporate Teamwork", desc: "Collaborative teams of draftsmen, engineers, and developers." },
  { icon: DollarSign, title: "Competitive Pay", desc: "Market-indexed pay scales with project performance bonuses." },
  { icon: Heart, title: "Comprehensive Health", desc: "Family medical insurance coverage programs." },
  { icon: Clock, title: "Structured Hours", desc: "Clear leave policies and site schedules." },
];

export default function CareersPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", position: "", coverLetter: "" });
  const [submitted, setSubmitted] = useState(false);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  return (
    <div style={{ background: "var(--navy-dark)", minHeight: "100vh", color: "var(--white)" }}>
      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg, var(--navy-dark), var(--navy))", padding: "160px 0 100px", position: "relative", overflow: "hidden", borderBottom: "1px solid var(--border-color)" }}>
        <div className="cad-grid" style={{ position: "absolute", inset: 0, opacity: 0.5 }} />
        <div className="container-custom" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>Join Our Team</div>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: "800", fontFamily: "Playfair Display, serif", marginBottom: "20px" }}>
            Build Your <span className="text-gold-gradient">Career With Us</span>
          </h1>
          <p style={{ color: "var(--slate-gray)", fontSize: "17px", maxWidth: "600px", margin: "0 auto", lineHeight: "1.8" }}>
            Work alongside experienced civil engineers, architects, and managers to deliver Hyderabad&apos;s next generation of landmarks.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="section-padding">
        <div className="container-custom">
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Why Join Us</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.6rem)", fontWeight: "800", fontFamily: "Playfair Display, serif" }}>
              Work at <span className="text-gold-gradient">Sumadha Arcade</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
            {perks.map((perk, i) => {
              const Icon = perk.icon;
              return (
                <div
                  key={i}
                  style={{
                    padding: "32px",
                    background: "var(--navy)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "4px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ color: "var(--gold)", marginBottom: "16px", display: "flex", justifyContent: "center" }}>
                    <Icon size={32} />
                  </div>
                  <h3 style={{ color: "var(--white)", fontWeight: "700", fontSize: "17px", fontFamily: "Playfair Display, serif", marginBottom: "10px" }}>{perk.title}</h3>
                  <p style={{ color: "var(--slate-gray)", fontSize: "14px", lineHeight: "1.5" }}>{perk.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="section-padding" style={{ background: "var(--navy)", borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)" }}>
        <div className="container-custom">
          <div style={{ marginBottom: "40px" }}>
            <div className="section-label">Open Positions</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.6rem)", fontWeight: "800", fontFamily: "Playfair Display, serif" }}>
              Current <span className="text-gold-gradient">Openings</span>
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {openings.map((job, i) => (
              <div
                key={i}
                style={{
                  padding: "24px 32px",
                  background: "var(--navy-dark)",
                  border: `1px solid ${selectedJob === job.title ? "var(--gold)" : "var(--border-color)"}`,
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "16px",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onClick={() => setSelectedJob(selectedJob === job.title ? null : job.title)}
                onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)"}
                onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.borderColor = selectedJob === job.title ? "var(--gold)" : "var(--border-color)"}
              >
                <div>
                  <h3 style={{ color: "var(--white)", fontSize: "18px", fontWeight: "700", fontFamily: "Playfair Display, serif", marginBottom: "8px" }}>{job.title}</h3>
                  <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                    {[job.dept, job.exp, job.location].map((tag, j) => (
                      <span key={j} style={{ color: "var(--slate-gray)", fontSize: "13.5px" }}>{j > 0 && "• "}{tag}</span>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <span style={{ padding: "4px 12px", background: "rgba(15, 81, 50, 0.08)", border: "1px solid rgba(15, 81, 50, 0.2)", borderRadius: "2px", color: "var(--gold)", fontSize: "12px", fontWeight: "600", fontFamily: "Space Grotesk, sans-serif" }}>{job.type}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); setForm({ ...form, position: job.title }); document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" }); }}
                    className="btn-primary" style={{ padding: "8px 18px", fontSize: "12px", letterSpacing: "0.5px" }}>
                    Apply <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply-form" className="section-padding">
        <div className="container-custom" style={{ maxWidth: "720px" }}>
          <div style={{ marginBottom: "40px", textAlign: "center" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Apply Now</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.6rem)", fontWeight: "800", fontFamily: "Playfair Display, serif" }}>
              Submit <span className="text-gold-gradient">Application</span>
            </h2>
          </div>

          {submitted ? (
            <div style={{ padding: "48px", background: "rgba(15, 81, 50, 0.05)", border: "1px solid rgba(15, 81, 50, 0.3)", borderRadius: "4px", textAlign: "center" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎉</div>
              <h3 style={{ color: "var(--gold)", fontSize: "22px", fontWeight: "700", fontFamily: "Playfair Display, serif", marginBottom: "12px" }}>Application Received</h3>
              <p style={{ color: "var(--slate-gray)" }}>Thank you. Our human resources department will review your qualifications and contact you within 5–7 business days.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} style={{ display: "flex", flexDirection: "column", gap: "20px", background: "var(--navy)", border: "1px solid var(--border-color)", borderRadius: "4px", padding: "36px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>FULL NAME *</label>
                  <input required className="form-input" placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>EMAIL *</label>
                  <input required type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>PHONE *</label>
                  <input required className="form-input" placeholder="+91 00000 00000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div>
                  <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>POSITION *</label>
                  <select required className="form-input" value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })}
                    style={{ color: form.position ? "var(--white)" : "var(--slate-gray)", cursor: "pointer", background: "var(--pure-white)" }}>
                    <option value="" style={{ background: "var(--pure-white)", color: "var(--slate-gray)" }}>Select position</option>
                    {openings.map((o) => <option key={o.title} value={o.title} style={{ background: "var(--pure-white)", color: "var(--white)" }}>{o.title}</option>)}
                    <option value="other" style={{ background: "var(--pure-white)", color: "var(--white)" }}>Other / General Application</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>RESUME / CV *</label>
                <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px", background: "rgba(15, 81, 50, 0.04)", border: "1px dashed rgba(15, 81, 50, 0.25)", borderRadius: "2px", cursor: "pointer", color: "var(--slate-gray)", fontSize: "14px" }}>
                  <Upload size={18} color="var(--gold)" /> Upload Resume (PDF, DOC, DOCX)
                  <input type="file" accept=".pdf,.doc,.docx" style={{ display: "none" }} />
                </label>
              </div>
              <div>
                <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>COVER LETTER</label>
                <textarea className="form-input" rows={5} placeholder="Tell us why you'd be a great fit for Sumadha Arcade..." value={form.coverLetter} onChange={(e) => setForm({ ...form, coverLetter: e.target.value })} style={{ resize: "vertical" }} />
              </div>
              <button type="submit" className="btn-primary" style={{ justifyContent: "center", width: "100%", padding: "16px" }}>
                Submit Application <Send size={14} />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
