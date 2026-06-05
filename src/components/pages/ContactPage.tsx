"use client";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, ArrowRight, ChevronDown, ChevronUp, Upload, Calendar } from "lucide-react";

const faqs = [
  { q: "How do I get a quote for my project?", a: "Fill out our contact form or call us at +91 98765 43210. Our estimating engineers will compile a baseline budget breakdown." },
  { q: "What types of construction projects do you handle?", a: "We handle residential villas, high-rise apartments, corporate commercial offices, industrial warehouses, and public infrastructure works." },
  { q: "How long does a typical project take?", a: "Residential builds typically take 8–14 months, and commercial towers span 12–24 months depending on slab layouts and approvals." },
  { q: "Do you provide project management services?", a: "Yes. We offer turnkey design-build contracting, managing design, structural checks, licensing, procurement, and site construction." },
  { q: "What is your payment structure?", a: "Our projects utilize milestone-based payment schedules tied to specific construction phases (curing, framing, plastering, etc.)." },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", projectType: "", budget: "", location: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ background: "var(--navy-dark)", minHeight: "100vh", color: "var(--white)" }}>
      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg, var(--navy-dark), var(--navy))", padding: "160px 0 100px", position: "relative", overflow: "hidden", borderBottom: "1px solid var(--border-color)" }}>
        <div className="cad-grid" style={{ position: "absolute", inset: 0, opacity: 0.5 }} />
        <div className="container-custom" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>Get In Touch</div>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: "800", fontFamily: "Playfair Display, serif", marginBottom: "20px", lineHeight: "1.1" }}>
            Let&apos;s Build Something <span className="text-gold-gradient">Extraordinary</span>
          </h1>
          <p style={{ color: "var(--slate-gray)", fontSize: "17px", maxWidth: "560px", margin: "0 auto", lineHeight: "1.8" }}>
            Discuss your upcoming construction project, bidding opportunities, or scheduling specifications.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding-sm" style={{ background: "var(--navy)" }}>
        <div className="container-custom">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
            {[
              { icon: MapPin, title: "Office Address", value: "Plot no. 338, Vanasthalipuram Rd, B.N Reddy Nagar, Hyderabad, Telangana 500070", href: "#map" },
              { icon: Phone, title: "Phone Support", value: "+91 98765 43210\n+91 98765 43211", href: "tel:+919876543210" },
              { icon: Mail, title: "Email Enquiries", value: "info@sumadhaarcade.com\nprojects@sumadhaarcade.com", href: "mailto:info@sumadhaarcade.com" },
              { icon: Clock, title: "Business Hours", value: "Mon–Sat: 9:00 AM – 6:00 PM\nSunday: Closed", href: undefined },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <div key={i} style={{ display: "block", padding: "32px", background: "var(--navy-dark)", border: "1px solid var(--border-color)", borderRadius: "4px" }}>
                  <div style={{ color: "var(--gold)", marginBottom: "16px" }}>
                    <Icon size={24} />
                  </div>
                  <h3 style={{ color: "var(--white)", fontWeight: "700", fontSize: "14px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1.5px", marginBottom: "12px", textTransform: "uppercase" }}>{card.title}</h3>
                  <p style={{ color: "var(--slate-gray)", fontSize: "13.5px", lineHeight: "1.6", whiteSpace: "pre-line" }}>{card.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form + Map */}
      <section id="quote" className="section-padding">
        <div className="container-custom">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "60px" }}>
            
            {/* Form */}
            <div>
              <div className="section-label">Send Us a Message</div>
              <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: "800", fontFamily: "Playfair Display, serif", marginBottom: "32px" }}>
                Request a <span className="text-gold-gradient">Free Quote</span>
              </h2>

              {submitted ? (
                <div style={{ padding: "48px", background: "rgba(15, 81, 50, 0.05)", border: "1px solid rgba(15, 81, 50, 0.3)", borderRadius: "4px", textAlign: "center" }}>
                  <div style={{ fontSize: "48px", marginBottom: "16px" }}>✅</div>
                  <h3 style={{ color: "var(--gold)", fontSize: "22px", fontWeight: "700", fontFamily: "Playfair Display, serif", marginBottom: "12px" }}>Request Received</h3>
                  <p style={{ color: "var(--slate-gray)", lineHeight: "1.7" }}>Thank you. Our estimating department will review your specifications and follow up within 24 business hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>FULL NAME *</label>
                      <input required className="form-input" placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>COMPANY NAME</label>
                      <input className="form-input" placeholder="Company (optional)" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>EMAIL *</label>
                      <input required type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>PHONE *</label>
                      <input required className="form-input" placeholder="+91 00000 00000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>PROJECT CATEGORY *</label>
                    <select required className="form-input" value={form.projectType} onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      style={{ color: form.projectType ? "var(--white)" : "var(--slate-gray)", cursor: "pointer", background: "var(--pure-white)" }}>
                      <option value="" disabled style={{ background: "var(--pure-white)", color: "var(--slate-gray)" }}>Select project category</option>
                      {["Residential Construction", "Commercial Construction", "Industrial Construction", "Infrastructure Development", "Renovation & Remodeling", "Architecture & Design", "Project Management", "Interior Fit-Out"].map((t) => (
                        <option key={t} value={t} style={{ background: "var(--pure-white)", color: "var(--white)" }}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>BUDGET RANGE</label>
                      <select className="form-input" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        style={{ color: form.budget ? "var(--white)" : "var(--slate-gray)", cursor: "pointer", background: "var(--pure-white)" }}>
                        <option value="" style={{ background: "var(--pure-white)", color: "var(--slate-gray)" }}>Select budget range</option>
                        {["Under ₹50L", "₹50L – ₹1 Cr", "₹1 Cr – ₹5 Cr", "₹5 Cr – ₹20 Cr", "₹20 Cr+"].map((b) => (
                          <option key={b} value={b} style={{ background: "var(--pure-white)", color: "var(--white)" }}>{b}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>PROJECT LOCATION</label>
                      <input className="form-input" placeholder="City / Area" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>MESSAGE *</label>
                    <textarea required className="form-input" rows={5} placeholder="Describe your project specifications, area requirements, and site location..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ resize: "vertical" }} />
                  </div>
                  <div>
                    <label style={{ color: "var(--slate-gray)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1px", display: "block", marginBottom: "6px" }}>ATTACH DRAWINGS (Optional)</label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px", background: "rgba(15, 81, 50, 0.04)", border: "1px dashed rgba(15, 81, 50, 0.25)", borderRadius: "2px", cursor: "pointer", color: "var(--slate-gray)", fontSize: "14px" }}>
                      <Upload size={18} color="var(--gold)" />
                      Upload layouts, blueprints, or documents (PDF, DWG, JPG)
                      <input type="file" multiple accept=".pdf,.dwg,.jpg,.jpeg,.png" style={{ display: "none" }} />
                    </label>
                  </div>
                  <button type="submit" className="btn-primary" style={{ justifyContent: "center", width: "100%", padding: "16px" }}>
                    Submit Enquiries <Send size={14} />
                  </button>
                </form>
              )}
            </div>

            {/* Right Panel: Map & Booking */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* Map */}
              <div id="map" style={{ borderRadius: "4px", overflow: "hidden", border: "1px solid var(--border-color)" }}>
                <iframe
                  src="https://maps.google.com/maps?q=Plot+no.+338,+Vanasthalipuram+Rd,+B.N+Reddy+Nagar,+Hyderabad,+Telangana+500070&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="300"
                  style={{ border: 0, display: "block", filter: "grayscale(70%) contrast(1.1) opacity(0.9)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sumadha Arcade Office Location"
                />
              </div>

              {/* Consultation Booking */}
              <div style={{ padding: "32px", background: "var(--navy)", border: "1px solid var(--border-color)", borderRadius: "4px" }}>
                <h3 style={{ color: "var(--white)", fontSize: "19px", fontWeight: "700", fontFamily: "Playfair Display, serif", marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <Calendar size={18} color="var(--gold)" /> Book Consultation
                </h3>
                <p style={{ color: "var(--slate-gray)", fontSize: "13.5px", lineHeight: "1.6", marginBottom: "20px" }}>
                  Arrange a project consultation session with one of our lead estimators.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
                  <input className="form-input" placeholder="Your Name" />
                  <input type="email" className="form-input" placeholder="Email Address" />
                  <input type="date" className="form-input" />
                  <select className="form-input" style={{ cursor: "pointer", background: "var(--pure-white)" }}>
                    <option>10:00 AM</option>
                    <option>11:00 AM</option>
                    <option>12:00 PM</option>
                    <option>2:00 PM</option>
                    <option>3:00 PM</option>
                    <option>4:00 PM</option>
                  </select>
                </div>
                <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Confirm Booking <ArrowRight size={16} />
                </button>
              </div>

              {/* Social Channels */}
              <div style={{ padding: "24px", background: "var(--navy)", border: "1px solid var(--border-color)", borderRadius: "4px" }}>
                <p style={{ color: "var(--slate-gray)", fontSize: "11px", fontFamily: "Space Grotesk, sans-serif", letterSpacing: "1.5px", marginBottom: "16px", textTransform: "uppercase", fontWeight: "700" }}>Corporate Networks</p>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {["LinkedIn", "Facebook", "Instagram", "YouTube"].map((s) => (
                    <a key={s} href="#" style={{ padding: "8px 16px", background: "rgba(15, 81, 50, 0.08)", border: "1px solid rgba(15, 81, 50, 0.15)", borderRadius: "2px", color: "var(--gold)", fontSize: "12px", fontFamily: "Space Grotesk, sans-serif", fontWeight: "600", textDecoration: "none", transition: "all 0.2s" }}
                      onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.background = "rgba(15, 81, 50, 0.15)"}
                      onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.background = "rgba(15, 81, 50, 0.08)"}>
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding-sm" style={{ background: "var(--navy)", borderTop: "1px solid var(--border-color)" }}>
        <div className="container-custom" style={{ maxWidth: "800px" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>FAQ</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: "800", fontFamily: "Playfair Display, serif" }}>
              Frequently Asked <span className="text-gold-gradient">Questions</span>
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {faqs.map((faq, i) => (
              <div key={i} className="accordion-item">
                <button className="accordion-header" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span style={{ color: "var(--white)", fontWeight: "600", fontSize: "14.5px", textAlign: "left" }}>{faq.q}</span>
                  {openFaq === i ? <ChevronUp size={16} color="var(--gold)" /> : <ChevronDown size={16} color="var(--gold)" />}
                </button>
                {openFaq === i && (
                  <div style={{ padding: "16px 24px", color: "var(--slate-gray)", fontSize: "13.5px", lineHeight: "1.7", background: "var(--navy-light)" }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
