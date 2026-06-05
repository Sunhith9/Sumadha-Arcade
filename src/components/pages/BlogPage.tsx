"use client";
import { useState } from "react";
import {
  Search,
  ArrowRight,
  Clock,
  User,
  Home,
  Leaf,
  Cpu,
  Compass,
  FileText,
  Building2,
  Smartphone,
  Layers
} from "lucide-react";
import Link from "next/link";

const categories = ["All", "Construction Tips", "Engineering Insights", "Industry News", "Architecture Trends", "Project Updates"];

const posts = [
  { id: "1", title: "10 Essential Tips for Building a Dream Home in Hyderabad", category: "Construction Tips", date: "Dec 15, 2024", author: "Ramesh Sumadha", readTime: "6 min", featured: true, icon: Home, desc: "Planning to build your dream home? Here are the essential factors you must consider before starting construction in Hyderabad." },
  { id: "2", title: "The Future of Sustainable Construction in India", category: "Industry News", date: "Dec 10, 2024", author: "Priya Venkataraman", readTime: "8 min", featured: true, icon: Leaf, desc: "How India's construction industry is embracing green building practices, LEED certifications, and eco-friendly materials." },
  { id: "3", title: "BIM Technology: Revolutionizing Modern Construction", category: "Engineering Insights", date: "Dec 5, 2024", author: "Suresh Naidu", readTime: "7 min", featured: false, icon: Cpu, desc: "How Building Information Modeling (BIM) is transforming the way we design, build, and manage construction projects." },
  { id: "4", title: "Biophilic Architecture: Bringing Nature Indoors", category: "Architecture Trends", date: "Nov 28, 2024", author: "Kavitha Reddy", readTime: "5 min", featured: false, icon: Compass, desc: "Exploring the growing trend of biophilic design in modern buildings and how it improves occupant well-being." },
  { id: "5", title: "Understanding RERA Compliance for Property Buyers", category: "Construction Tips", date: "Nov 20, 2024", author: "Arun Sharma", readTime: "9 min", featured: false, icon: FileText, desc: "Everything property buyers and developers need to know about RERA compliance in Telangana." },
  { id: "6", title: "Tech Hub Corporate Center: Project Spotlight", category: "Project Updates", date: "Nov 15, 2024", author: "Ramesh Sumadha", readTime: "4 min", featured: false, icon: Building2, desc: "An inside look at our flagship commercial project — the Tech Hub Corporate Center in HITEC City." },
  { id: "7", title: "Smart Homes: Technology Meets Construction", category: "Engineering Insights", date: "Nov 10, 2024", author: "Suresh Naidu", readTime: "6 min", featured: false, icon: Smartphone, desc: "How smart home technology is being integrated into modern residential construction projects." },
  { id: "8", title: "Material Innovation: Next-Gen Building Materials", category: "Architecture Trends", date: "Nov 5, 2024", author: "Priya Venkataraman", readTime: "7 min", featured: false, icon: Layers, desc: "A look at cutting-edge building materials changing the construction landscape in 2024." },
];


export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const featured = posts.filter((p) => p.featured);
  const filtered = posts
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .filter((p) => !search || p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ background: "var(--navy-dark)", minHeight: "100vh", color: "var(--white)" }}>
      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg, var(--navy-dark), var(--navy))", padding: "160px 0 100px", position: "relative", overflow: "hidden" }}>
        <div className="cad-grid" style={{ position: "absolute", inset: 0, opacity: 0.5 }} />
        <div className="container-custom" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <div>
            <div className="section-label" style={{ justifyContent: "center" }}>Knowledge Hub</div>
            <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: "900", fontFamily: "Playfair Display, serif", marginBottom: "20px", color: "var(--white)" }}>
              Blog & <span className="text-gold-gradient">Insights</span>
            </h1>
            <p style={{ color: "var(--slate-gray)", fontSize: "16px", maxWidth: "600px", margin: "0 auto", lineHeight: "1.8", fontFamily: "Inter, sans-serif" }}>
              Expert insights, construction tips, and industry trends from the Sumadha Arcade team.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="section-padding" style={{ borderTop: "1px solid var(--border-color)" }}>
        <div className="container-custom">
          <div style={{ marginBottom: "36px" }}>
            <div className="section-label">Featured Articles</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: "800", fontFamily: "Playfair Display, serif", color: "var(--white)" }}>
              Editor&apos;s <span className="text-gold-gradient">Picks</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "28px", marginBottom: "64px" }}>
            {featured.map((post) => {
              const IconComponent = post.icon;
              return (
                <div
                  key={post.id}
                  className="corp-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    padding: "0",
                    overflow: "hidden",
                  }}
                >
                  {/* Visual Banner */}
                  <div style={{
                    height: "180px",
                    background: "var(--navy-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    borderBottom: "1px solid var(--border-color)"
                  }}>
                    <div className="cad-grid" style={{ position: "absolute", inset: 0, opacity: 0.3 }} />
                    <IconComponent size={56} color="var(--gold)" style={{ opacity: 0.8, zIndex: 1 }} />
                    <div style={{ position: "absolute", top: "16px", left: "16px" }}>
                      <span style={{ padding: "4px 12px", background: "rgba(15, 81, 50, 0.08)", border: "1px solid rgba(15, 81, 50, 0.2)", borderRadius: "2px", color: "var(--gold)", fontSize: "11px", fontWeight: "700", fontFamily: "Space Grotesk, sans-serif" }}>{post.category}</span>
                    </div>
                    <div style={{ position: "absolute", top: "16px", right: "16px" }}>
                      <span style={{ padding: "4px 10px", background: "var(--navy-light)", border: "1px solid var(--border-color)", borderRadius: "2px", color: "var(--gold)", fontSize: "11px", fontWeight: "600", fontFamily: "Space Grotesk, sans-serif" }}>Featured</span>
                    </div>
                  </div>
                  <div style={{ padding: "28px", flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--slate-gray)", fontSize: "12px" }}><Clock size={12} /> {post.readTime} read</span>
                        <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--slate-gray)", fontSize: "12px" }}><User size={12} /> {post.author}</span>
                      </div>
                      <h3 style={{ color: "var(--white)", fontSize: "20px", fontWeight: "700", fontFamily: "Playfair Display, serif", marginBottom: "12px", lineHeight: "1.4" }}>{post.title}</h3>
                      <p style={{ color: "var(--slate-gray)", fontSize: "14px", lineHeight: "1.7", marginBottom: "24px" }}>{post.desc}</p>
                    </div>
                    <Link href={`/blog/${post.id}`} style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--gold)", fontSize: "13px", fontWeight: "600", textDecoration: "none", transition: "color 0.2s ease" }}>
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Filter & Search */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px", marginBottom: "40px", paddingBottom: "20px", borderBottom: "1px solid var(--border-color)" }}>
            <div style={{ position: "relative", minWidth: "280px" }}>
              <Search size={16} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: "var(--slate-gray)" }} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="form-input"
                style={{ paddingLeft: "48px" }}
              />
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "4px",
                    border: activeCategory === cat ? "1px solid var(--gold)" : "1px solid var(--border-color)",
                    background: activeCategory === cat ? "var(--gold)" : "transparent",
                    color: activeCategory === cat ? "var(--pure-white)" : "var(--slate-gray)",
                    fontSize: "12px",
                    cursor: "pointer",
                    fontFamily: "Space Grotesk, sans-serif",
                    fontWeight: "600",
                    transition: "all 0.2s ease"
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* All Posts Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
            {filtered.map((post) => {
              const IconComponent = post.icon;
              return (
                <div
                  key={post.id}
                  className="corp-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    padding: "0",
                    overflow: "hidden",
                  }}
                >
                  <div style={{
                    height: "120px",
                    background: "var(--navy-light)",
                    borderBottom: "1px solid var(--border-color)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative"
                  }}>
                    <IconComponent size={40} color="var(--gold)" style={{ opacity: 0.7 }} />
                  </div>
                  <div style={{ padding: "24px", flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <span style={{
                        padding: "3px 10px",
                        background: "var(--navy-light)",
                        border: "1px solid var(--border-color)",
                        borderRadius: "2px",
                        color: "var(--slate-gray)",
                        fontSize: "10px",
                        fontWeight: "700",
                        fontFamily: "Space Grotesk, sans-serif",
                        display: "inline-block",
                        marginBottom: "12px"
                      }}>
                        {post.category}
                      </span>
                      <h3 style={{ color: "var(--white)", fontSize: "16px", fontWeight: "700", fontFamily: "Playfair Display, serif", marginBottom: "8px", lineHeight: "1.4" }}>
                        {post.title}
                      </h3>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px", paddingTop: "12px", borderTop: "1px solid var(--border-color)" }}>
                      <span style={{ color: "var(--slate-gray)", fontSize: "11px" }}>{post.date}</span>
                      <span style={{ color: "var(--slate-gray)", fontSize: "11px" }}>{post.readTime} read</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
