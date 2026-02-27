"use client";
import Link from "next/link";
import { useState } from "react";

const cards = [
  {
    href: "/dashboard/user",
    icon: "🛍️",
    title: "User Interface",
    desc: "Browse products, manage cart, track orders — the customer-facing storefront experience.",
    color: "#6c63ff",
    bg: "linear-gradient(135deg,#6c63ff22,#6c63ff08)",
    stats: ["2.4k Active Users", "98% Satisfaction", "340 Orders Today"],
  },
  {
    href: "/dashboard/admin",
    icon: "📊",
    title: "Admin Dashboard",
    desc: "Revenue analytics, inventory management, order fulfillment and operational controls.",
    color: "#00d9a3",
    bg: "linear-gradient(135deg,#00d9a322,#00d9a308)",
    stats: ["$48.2k Revenue", "1,284 Orders", "94 Pending"],
  },
  {
    href: "/dashboard/developer",
    icon: "💻",
    title: "Developer Panel",
    desc: "API health, system metrics, error logs, and technical infrastructure overview.",
    color: "#ffd166",
    bg: "linear-gradient(135deg,#ffd16622,#ffd16608)",
    stats: ["99.9% Uptime", "42ms Avg Latency", "0 Critical Errors"],
  },
];

export default function Home() {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <header style={{ padding: "28px 48px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 16, background: "var(--surface)" }}>
        <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#6c63ff,#ff6584)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🎮</div>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, background: "linear-gradient(90deg,#6c63ff,#ff6584)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Mario E-commerce</h1>
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>Select an interface to continue</p>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 8, height: 8, background: "#00d9a3", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 8px #00d9a3" }}></span>
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>All systems operational</span>
        </div>
      </header>

      {/* Hero */}
      <div style={{ textAlign: "center", padding: "64px 48px 32px" }}>
        <p style={{ fontSize: 13, color: "var(--primary)", textTransform: "uppercase", letterSpacing: 3, fontWeight: 600, marginBottom: 16 }}>E-commerce Platform</p>
        <h2 style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.1, marginBottom: 16 }}>
          Choose Your<br />
          <span style={{ background: "linear-gradient(90deg,#6c63ff,#00d9a3)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Dashboard View</span>
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: 17, maxWidth: 480, margin: "0 auto" }}>
          Three powerful interfaces — for customers, administrators, and developers.
        </p>
      </div>

      {/* Cards */}
      <div style={{ display: "flex", gap: 24, padding: "32px 48px 64px", justifyContent: "center", flexWrap: "wrap", flex: 1 }}>
        {cards.map((c, i) => (
          <Link href={c.href} key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: hovered === i ? c.bg : "var(--surface)",
              border: `1px solid ${hovered === i ? c.color + "55" : "var(--border)"}`,
              borderRadius: 20,
              padding: "36px 32px",
              width: 320,
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
              transform: hovered === i ? "translateY(-8px)" : "none",
              boxShadow: hovered === i ? `0 20px 60px ${c.color}22` : "var(--shadow)",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}>
            <div style={{ fontSize: 48 }}>{c.icon}</div>
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: hovered === i ? c.color : "var(--text)" }}>{c.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.6 }}>{c.desc}</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
              {c.stats.map((s, j) => (
                <div key={j} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.color, flexShrink: 0 }}></div>
                  <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{s}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 6, color: c.color, fontSize: 14, fontWeight: 600 }}>
              <span>Open Dashboard</span>
              <span style={{ transition: "transform 0.3s", transform: hovered === i ? "translateX(4px)" : "none" }}>→</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--border)", padding: "20px 48px", display: "flex", justifyContent: "center", color: "var(--text-muted)", fontSize: 13 }}>
        Mario E-commerce Platform © 2024 · Built with Next.js
      </footer>
    </div>
  );
}
