"use client";
import { Phone, Send } from "lucide-react";
import Link from "next/link";

export default function FloatingSidebar() {
  const whatsappNumber = "919876543210";
  const message = "Hello! I'm interested in your construction services. Could you please provide more information?";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div
      style={{
        position: "fixed",
        right: 0,
        top: "50%",
        transform: "translateY(-50%)",
        background: "var(--gold)",
        borderTopLeftRadius: "8px",
        borderBottomLeftRadius: "8px",
        display: "flex",
        flexDirection: "column",
        zIndex: 998,
        boxShadow: "-4px 10px 30px rgba(15, 81, 50, 0.25)",
        overflow: "hidden",
      }}
    >
      {/* Get a Quote Link */}
      <Link
        href="/contact"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          padding: "16px 12px",
          color: "#FFFFFF",
          textDecoration: "none",
          fontSize: "9px",
          fontWeight: "700",
          fontFamily: "Space Grotesk, sans-serif",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          textAlign: "center",
          width: "72px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--gold-light)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      >
        <Send size={16} color="white" />
        <span>Get Quote</span>
      </Link>

      {/* Call Us Link */}
      <a
        href="tel:+919876543210"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          padding: "16px 12px",
          color: "#FFFFFF",
          textDecoration: "none",
          fontSize: "9px",
          fontWeight: "700",
          fontFamily: "Space Grotesk, sans-serif",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          textAlign: "center",
          width: "72px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--gold-light)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      >
        <Phone size={16} color="white" />
        <span>Call Us</span>
      </a>

      {/* WhatsApp Link */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          padding: "16px 12px",
          color: "#FFFFFF",
          textDecoration: "none",
          fontSize: "9px",
          fontWeight: "700",
          fontFamily: "Space Grotesk, sans-serif",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          textAlign: "center",
          width: "72px",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--gold-light)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      >
        {/* Outline/Simple WhatsApp SVG */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.338 5.393 0 11.944 0a11.9 11.9 0 0 1 8.448 3.502c2.257 2.257 3.5 5.257 3.499 8.44a11.9 11.9 0 0 1-11.892 11.893 11.82 11.82 0 0 1-5.68-1.448L0 24zm6.302-1.652l.36-.214a9.87 9.87 0 0 0 5.035 1.378h.004c5.449 0 9.882-4.436 9.885-9.888a9.82 9.82 0 0 0-2.894-6.993 9.87 9.87 0 0 0-6.992-2.897C5.399 2.136.963 6.571.96 12.022c0 2.096.547 4.14 1.588 5.945l.235.375-1.002 3.653 3.738-.981zM17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
