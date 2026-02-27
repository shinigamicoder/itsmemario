"use client";
import Link from "next/link";

const services = [
    { name: "API Gateway", status: "Healthy", latency: "38ms", uptime: "99.98%", color: "#00d9a3" },
    { name: "Database (Postgres)", status: "Healthy", latency: "12ms", uptime: "99.99%", color: "#00d9a3" },
    { name: "Redis Cache", status: "Healthy", latency: "4ms", uptime: "100%", color: "#00d9a3" },
    { name: "Stripe Payments", status: "Degraded", latency: "210ms", uptime: "98.2%", color: "#ffd166" },
    { name: "Email Service", status: "Healthy", latency: "55ms", uptime: "99.9%", color: "#00d9a3" },
    { name: "CDN / Assets", status: "Healthy", latency: "8ms", uptime: "100%", color: "#00d9a3" },
];

const logs = [
    { level: "INFO", time: "11:38:12", msg: "POST /api/orders – 201 Created (42ms)" },
    { level: "INFO", time: "11:38:09", msg: "GET /api/products – 200 OK (18ms)" },
    { level: "WARN", time: "11:37:54", msg: "Stripe webhook retry #2 – response timeout" },
    { level: "INFO", time: "11:37:48", msg: "User auth – token refreshed for uid:8821" },
    { level: "ERROR", time: "11:36:30", msg: "Payment gateway timeout (retrying...)" },
    { level: "INFO", time: "11:36:22", msg: "Cache miss – product:2 fetched from DB" },
    { level: "INFO", time: "11:35:58", msg: "GET /api/users – 200 OK (9ms)" },
];

const metrics = [
    { label: "Req / min", value: "3,284", icon: "⚡", color: "#6c63ff" },
    { label: "Error Rate", value: "0.4%", icon: "🚨", color: "#ff6584" },
    { label: "Avg Latency", value: "42ms", icon: "⏱️", color: "#4facfe" },
    { label: "DB Queries/s", value: "842", icon: "🗄️", color: "#00d9a3" },
    { label: "Cache Hit Rate", value: "94.2%", icon: "💾", color: "#ffd166" },
    { label: "CPU Usage", value: "34%", icon: "🖥️", color: "#6c63ff" },
];

const logColor: Record<string, string> = {
    INFO: "#4facfe", WARN: "#ffd166", ERROR: "#ff6584",
};

export default function DeveloperDashboard() {
    return (
        <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column" }}>
            {/* Header */}
            <header style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", padding: "0 40px", display: "flex", alignItems: "center", height: 60, gap: 16 }}>
                <Link href="/" style={{ color: "var(--text-muted)", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>← Home</Link>
                <div style={{ width: 1, height: 20, background: "var(--border)" }}></div>
                <span style={{ fontSize: 16 }}>💻</span>
                <span style={{ fontWeight: 700, fontSize: 16 }}>Developer Panel</span>
                <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 8, height: 8, background: "#00d9a3", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 10px #00d9a3" }}></span>
                    <span style={{ color: "var(--green)", fontSize: 12, fontWeight: 600 }}>All systems operational</span>
                    <span style={{ color: "var(--text-muted)", fontSize: 12, marginLeft: 8 }}>v2.4.1</span>
                </div>
            </header>

            <div style={{ flex: 1, padding: "28px 40px", display: "flex", flexDirection: "column", gap: 24 }}>
                {/* Metrics */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 14 }}>
                    {metrics.map((m, i) => (
                        <div key={i} style={{ background: "var(--surface)", border: `1px solid ${m.color}33`, borderRadius: 14, padding: "18px 16px", textAlign: "center" }}>
                            <div style={{ fontSize: 26, marginBottom: 8 }}>{m.icon}</div>
                            <div style={{ fontSize: 22, fontWeight: 800, color: m.color, marginBottom: 4 }}>{m.value}</div>
                            <div style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>{m.label}</div>
                        </div>
                    ))}
                </div>

                {/* Services + Logs */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, flex: 1 }}>
                    {/* Services Health */}
                    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "24px" }}>
                        <h2 style={{ fontWeight: 700, fontSize: 16, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
                            <span>🔧</span> Service Health
                        </h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                            {services.map((s, i) => (
                                <div key={i} style={{ display: "flex", alignItems: "center", background: "var(--surface2)", borderRadius: 10, padding: "14px 16px", border: `1px solid ${s.color}22` }}>
                                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.color, marginRight: 12, boxShadow: `0 0 8px ${s.color}` }}></div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600, fontSize: 14 }}>{s.name}</div>
                                        <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>Uptime: {s.uptime}</div>
                                    </div>
                                    <div style={{ textAlign: "right" }}>
                                        <div style={{ color: s.color, fontSize: 12, fontWeight: 700 }}>{s.status}</div>
                                        <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{s.latency}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Live Logs */}
                    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "24px", display: "flex", flexDirection: "column" }}>
                        <h2 style={{ fontWeight: 700, fontSize: 16, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
                            <span>📋</span> Live Request Logs
                        </h2>
                        <div style={{ background: "#0a0a0f", borderRadius: 10, padding: "16px", flex: 1, fontFamily: "monospace", overflowY: "auto" }}>
                            {logs.map((l, i) => (
                                <div key={i} style={{ display: "flex", gap: 12, marginBottom: 10, alignItems: "flex-start" }}>
                                    <span style={{ color: logColor[l.level], fontWeight: 700, fontSize: 11, minWidth: 40 }}>{l.level}</span>
                                    <span style={{ color: "#555", fontSize: 11 }}>{l.time}</span>
                                    <span style={{ color: l.level === "ERROR" ? "#ff6584" : l.level === "WARN" ? "#ffd166" : "#8888a8", fontSize: 12, wordBreak: "break-all" }}>{l.msg}</span>
                                </div>
                            ))}
                            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                                <span style={{ width: 8, height: 8, background: "var(--green)", borderRadius: "50%", display: "inline-block", animation: "pulse 1.5s infinite" }}></span>
                                <span style={{ color: "var(--green)", fontSize: 11 }}>Live · Streaming logs...</span>
                            </div>
                        </div>

                        {/* API Endpoints */}
                        <div style={{ marginTop: 20 }}>
                            <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 12, color: "var(--text-muted)" }}>Key API Endpoints</h3>
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                {[
                                    { method: "GET", endpoint: "/api/products", status: "200" },
                                    { method: "POST", endpoint: "/api/orders", status: "201" },
                                    { method: "PUT", endpoint: "/api/users/:id", status: "200" },
                                    { method: "DELETE", endpoint: "/api/cart/:id", status: "204" },
                                ].map((e, i) => (
                                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, fontFamily: "monospace" }}>
                                        <span style={{ background: e.method === "GET" ? "#4facfe22" : e.method === "POST" ? "#00d9a322" : e.method === "PUT" ? "#ffd16622" : "#ff658422", color: e.method === "GET" ? "#4facfe" : e.method === "POST" ? "#00d9a3" : e.method === "PUT" ? "#ffd166" : "#ff6584", padding: "2px 8px", borderRadius: 4, fontWeight: 800, minWidth: 52, textAlign: "center" }}>{e.method}</span>
                                        <span style={{ color: "var(--text-muted)", flex: 1 }}>{e.endpoint}</span>
                                        <span style={{ color: "#00d9a3" }}>{e.status}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
