"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot } from "lucide-react";

type Message = {
  id: number;
  role: "bot" | "user";
  text: string;
};

const faqResponses: Record<string, string> = {
  services:
    "We offer: Residential Construction, Commercial Construction, Industrial Construction, Infrastructure Development, Renovation & Remodeling, Architecture & Design, Project Management, and Interior Fit-Out Solutions.",
  residential:
    "Our residential construction services cover custom homes, luxury villas, apartment complexes, and gated communities. We handle everything from design to handover with premium materials.",
  commercial:
    "We build offices, retail centers, hotels, and mixed-use developments. Our commercial projects are delivered on time with full compliance to commercial building codes.",
  industrial:
    "Our industrial projects include factories, warehouses, processing plants, and large-scale industrial facilities. We manage complex structural and MEP requirements.",
  quote:
    "For a free quote, please visit our Contact page or use the Cost Calculator on the homepage. You can also call us at +91 98765 43210 or email info@sumadhaarcade.com.",
  timeline:
    "Project timelines depend on scope and complexity. Residential homes: 8–14 months. Commercial buildings: 12–24 months. Industrial facilities: 18–36 months. We always commit to agreed schedules.",
  cost:
    "Construction costs vary by project type, size, quality grade, and location. Use our free Cost Calculator on the homepage for a quick estimate, or contact us for a detailed quotation.",
  experience:
    "Sumadha Arcade has over 15 years of experience with 500+ completed projects across Hyderabad and Telangana. We are ISO 9001:2015 certified.",
  location:
    "Our office is at Plot no. 338, Vanasthalipuram Rd, B.N Reddy Nagar, Hyderabad, Telangana 500070. We operate across Hyderabad and surrounding regions.",
  contact:
    "📞 Phone: +91 98765 43210\n✉️ Email: info@sumadhaarcade.com\n🕐 Hours: Mon–Sat, 9 AM – 6 PM\n📍 Location: B.N Reddy Nagar, Hyderabad",
  hello:
    "Hello! Welcome to Sumadha Arcade. I'm here to help you with information about our construction services, costs, timelines, and more. What can I assist you with?",
  hi: "Hello! Welcome to Sumadha Arcade. How can I assist you today?",
  thanks: "You're welcome! Is there anything else I can help you with? Feel free to contact us at +91 98765 43210 for personalized assistance.",
};

function getBotResponse(input: string): string {
  const msg = input.toLowerCase();
  if (msg.match(/\b(hi|hello|hey|greet)\b/)) return faqResponses.hello;
  if (msg.match(/\b(thank|thanks|thank you)\b/)) return faqResponses.thanks;
  if (msg.match(/\b(service|offer|provide|what do)\b/)) return faqResponses.services;
  if (msg.match(/\b(residential|home|villa|apartment|house)\b/)) return faqResponses.residential;
  if (msg.match(/\b(commercial|office|retail|mall|shop)\b/)) return faqResponses.commercial;
  if (msg.match(/\b(industrial|factory|warehouse|plant)\b/)) return faqResponses.industrial;
  if (msg.match(/\b(quote|estimate|price|how much|cost|rate|budget)\b/)) return faqResponses.cost;
  if (msg.match(/\b(time|timeline|duration|how long|days|months|weeks)\b/)) return faqResponses.timeline;
  if (msg.match(/\b(experience|year|project|portfolio|how many)\b/)) return faqResponses.experience;
  if (msg.match(/\b(location|address|where|office|find)\b/)) return faqResponses.location;
  if (msg.match(/\b(contact|phone|call|email|reach|number)\b/)) return faqResponses.contact;
  return "Thank you for your question! For detailed information, please contact our team at +91 98765 43210 or email info@sumadhaarcade.com. You can also visit our Contact page to request a free consultation. 🏗️";
}

const quickReplies = [
  "What services do you offer?",
  "Get a cost estimate",
  "How long does construction take?",
  "Contact information",
];

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "bot",
      text: "👋 Hello! I'm the Sumadha Arcade Assistant. I can help you with information about our construction services, costs, timelines, and more. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const messageIdRef = useRef(1);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const nextId = messageIdRef.current;
    messageIdRef.current += 2;
    const userMsg: Message = { id: nextId, role: "user", text };
    
    // We get the latest messages up to now plus the new user message
    const currentMessages = [...messages, userMsg];
    
    setMessages(currentMessages);
    setInput("");
    setTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: currentMessages }),
      });

      const data = await response.json();

      const botMsg: Message = {
        id: nextId + 1,
        role: "bot",
        text: data.text || data.error || "Sorry, I am having trouble connecting to my brain right now.",
      };
      setMessages((m) => [...m, botMsg]);
    } catch (error) {
      const botMsg: Message = {
        id: nextId + 1,
        role: "bot",
        text: "Sorry, there was a network error connecting to the AI.",
      };
      setMessages((m) => [...m, botMsg]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: "fixed",
          bottom: "100px",
          right: "28px",
          width: "54px",
          height: "54px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          boxShadow: "0 8px 24px rgba(15,81,50,0.3)",
        }}
        aria-label="Open AI Assistant"
      >
        {open ? <X size={22} color="var(--pure-white)" /> : <Bot size={22} color="var(--pure-white)" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 250, damping: 25 }}
            style={{
              position: "fixed",
              bottom: "168px",
              right: "28px",
              width: "min(380px, calc(100vw - 40px))",
              height: "500px",
              background: "rgba(255,255,255,0.96)",
              border: "1px solid var(--border-color)",
              borderRadius: "20px",
              zIndex: 999,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              boxShadow: "0 20px 60px rgba(15,81,50,0.15)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "16px 20px",
                background: "linear-gradient(90deg, rgba(15,81,50,0.1), rgba(15,81,50,0.03))",
                borderBottom: "1px solid var(--border-color)",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Bot size={18} color="var(--pure-white)" />
              </div>
              <div>
                <div style={{ color: "var(--white)", fontWeight: "700", fontSize: "14px", fontFamily: "Inter, sans-serif" }}>
                  Sumadha AI Assistant
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4CAF50" }} />
                  <span style={{ color: "var(--slate-gray)", fontSize: "11px", fontFamily: "Inter, sans-serif" }}>Online</span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: "flex",
                    justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  }}
                >
                  <div
                    style={{
                      maxWidth: "80%",
                      padding: "10px 14px",
                      borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                      background: msg.role === "user"
                        ? "linear-gradient(135deg, var(--gold), var(--gold-light))"
                        : "var(--navy-light)",
                      border: msg.role === "bot" ? "1px solid var(--border-color)" : "none",
                      color: msg.role === "user" ? "var(--pure-white)" : "var(--white)",
                      fontSize: "13px",
                      lineHeight: "1.6",
                      fontFamily: "Inter, sans-serif",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div style={{ display: "flex", gap: "4px", padding: "12px 14px", background: "var(--navy-light)", border: "1px solid var(--border-color)", borderRadius: "16px 16px 16px 4px", width: "fit-content" }}>
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--gold)" }}
                    />
                  ))}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div
              style={{
                padding: "8px 12px",
                display: "flex",
                gap: "6px",
                flexWrap: "wrap",
                borderTop: "1px solid var(--border-color)",
              }}
            >
              {quickReplies.map((r) => (
                <button
                  key={r}
                  onClick={() => sendMessage(r)}
                  style={{
                    padding: "5px 10px",
                    borderRadius: "20px",
                    border: "1px solid var(--border-color)",
                    background: "var(--navy-light)",
                    color: "var(--gold)",
                    fontSize: "11px",
                    cursor: "pointer",
                    fontFamily: "Inter, sans-serif",
                    transition: "all 0.2s ease",
                  }}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Input */}
            <div
              style={{
                padding: "12px 16px",
                borderTop: "1px solid var(--border-color)",
                display: "flex",
                gap: "10px",
                alignItems: "center",
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Type your question..."
                style={{
                  flex: 1,
                  padding: "10px 14px",
                  background: "var(--pure-white)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "8px",
                  color: "var(--white)",
                  fontSize: "13px",
                  fontFamily: "Inter, sans-serif",
                  outline: "none",
                }}
              />
              <button
                onClick={() => sendMessage(input)}
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "8px",
                  background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Send size={16} color="var(--pure-white)" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
