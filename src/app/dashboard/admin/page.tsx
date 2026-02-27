"use client";
import Link from "next/link";

const stats = [
    { label: "Total Revenue", value: "$48,284", change: "+12.5%", up: true, icon: "💰", color: "#6c63ff" },
    { label: "Total Orders", value: "1,284", change: "+8.2%", up: true, icon: "📦", color: "#00d9a3" },
    { label: "Active Users", value: "2,419", change: "+3.1%", up: true, icon: "👥", color: "#4facfe" },
    { label: "Avg Order Value", value: "$37.60", change: "-1.4%", up: false, icon: "🧾", color: "#ffd166" },
];

const orders = [
    { id: "#ORD-8821", customer: "Alex Johnson", product: "Air Max Sneakers", amount: "$129.99", status: "Delivered", time: "2h ago" },
    { id: "#ORD-8820", customer: "Sara Kim", product: "Smart Watch Pro", amount: "$299.99", status: "Processing", time: "3h ago" },
    { id: "#ORD-8819", customer: "Mike Chen", product: "Wireless Earbuds", amount: "$149.99", status: "Shipped", time: "5h ago" },
    { id: "#ORD-8818", customer: "Priya Patel", product: "Leather Jacket", amount: "$199.99", status: "Pending", time: "6h ago" },
    { id: "#ORD-8817", customer: "Tom Wilson", product: "Sunglasses Elite", amount: "$89.99", status: "Delivered", time: "8h ago" },
];

const topProducts = [
    { name: "Wireless Earbuds", sold: 445, revenue: "$66,725", bar: 100 },
    { name: "Smart Watch Pro", sold: 320, revenue: "$95,997", bar: 72 },
    { name: "Air Max Sneakers", sold: 280, revenue: "$36,397", bar: 63 },
    { name: "Leather Jacket", sold: 198, revenue: "$39,598", bar: 44 },
];

const statusColor: Record<string, string> = {
    Delivered: "#00d9a3", Processing: "#6c63ff", Shipped: "#4facfe", Pending: "#ffd166",
};

export default function AdminDashboard() {
    return (
        <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex" }}>
            {/* Sidebar */}
            <aside style={{ width: 240, background: "var(--surface)", borderRight: "1px solid var(--border)", padding: "24px 0", display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
                <div style={{ padding: "0 20px 24px", borderBottom: "1px solid var(--border)", marginBottom: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#6c63ff,#00d9a3)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📊</div>
                        <div>
                            <div style={{ fontWeight: 700, fontSize: 15 }}>Admin Panel</div>
                            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Mario E-commerce</div>
                        </div>
                    </div>
                </div>
                {[
                    { icon: "🏠", label: "Overview", active: true },
                    { icon: "📦", label: "Orders", active: false },
                    { icon: "🏷️", label: "Products", active: false },
                    { icon: "👥", label: "Customers", active: false },
                    { icon: "📈", label: "Analytics", active: false },
                    { icon: "⚙️", label: "Settings", active: false },
                ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 20px", background: item.active ? "var(--primary)18" : "transparent", borderLeft: item.active ? "3px solid var(--primary)" : "3px solid transparent", cursor: "pointer", color: item.active ? "var(--primary)" : "var(--text-muted)", fontWeight: item.active ? 600 : 400, fontSize: 14, transition: "all 0.2s" }}>
                        <span>{item.icon}</span><span>{item.label}</span>
                    </div>
                ))}
                <div style={{ marginTop: "auto", padding: "20px" }}>
                    <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--text-muted)", fontSize: 13 }}>← Back to Home</Link>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, overflow: "auto", padding: "32px 36px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                    <div>
                        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>Dashboard Overview</h1>
                        <p style={{ color: "var(--text-muted)", fontSize: 14 }}>Welcome back! Here's what's happening today.</p>
                    </div>
                    <div style={{ background: "var(--primary)", borderRadius: 10, padding: "10px 22px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>+ New Report</div>
                </div>

                {/* Stats */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
                    {stats.map((s, i) => (
                        <div key={i} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "22px 24px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                                <span style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1, fontWeight: 600 }}>{s.label}</span>
                                <span style={{ fontSize: 22 }}>{s.icon}</span>
                            </div>
                            <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>{s.value}</div>
                            <span style={{ fontSize: 12, color: s.up ? "#00d9a3" : "#ff6584", background: s.up ? "#00d9a318" : "#ff658418", padding: "3px 8px", borderRadius: 6, fontWeight: 600 }}>{s.change} vs last month</span>
                        </div>
                    ))}
                </div>

                {/* Orders + Top Products */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 24 }}>
                    {/* Orders Table */}
                    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "24px" }}>
                        <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Recent Orders</h2>
                        <table style={{ width: "100%", borderCollapse: "collapse" }}>
                            <thead>
                                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                                    {["Order", "Customer", "Product", "Amount", "Status", "Time"].map(h => (
                                        <th key={h} style={{ textAlign: "left", padding: "0 12px 12px 0", fontSize: 12, color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((o, i) => (
                                    <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                                        <td style={{ padding: "14px 12px 14px 0", fontSize: 13, fontWeight: 700, color: "var(--primary)" }}>{o.id}</td>
                                        <td style={{ padding: "14px 12px 14px 0", fontSize: 13 }}>{o.customer}</td>
                                        <td style={{ padding: "14px 12px 14px 0", fontSize: 13, color: "var(--text-muted)" }}>{o.product}</td>
                                        <td style={{ padding: "14px 12px 14px 0", fontSize: 13, fontWeight: 700 }}>{o.amount}</td>
                                        <td style={{ padding: "14px 12px 14px 0" }}>
                                            <span style={{ background: statusColor[o.status] + "22", color: statusColor[o.status], padding: "3px 10px", borderRadius: 6, fontSize: 12, fontWeight: 700 }}>{o.status}</span>
                                        </td>
                                        <td style={{ padding: "14px 0", fontSize: 12, color: "var(--text-muted)" }}>{o.time}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Top Products */}
                    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "24px" }}>
                        <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Top Products</h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                            {topProducts.map((p, i) => (
                                <div key={i}>
                                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                                        <span style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</span>
                                        <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{p.sold} sold</span>
                                    </div>
                                    <div style={{ height: 6, background: "var(--surface2)", borderRadius: 3, overflow: "hidden" }}>
                                        <div style={{ height: "100%", width: `${p.bar}%`, background: "linear-gradient(90deg,var(--primary),var(--blue))", borderRadius: 3, transition: "width 1s" }}></div>
                                    </div>
                                    <div style={{ fontSize: 12, color: "var(--green)", marginTop: 4 }}>{p.revenue} revenue</div>
                                </div>
                            ))}
                        </div>

                        {/* Revenue chart (simple visual) */}
                        <div style={{ marginTop: 28, borderTop: "1px solid var(--border)", paddingTop: 20 }}>
                            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Weekly Revenue</div>
                            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 80 }}>
                                {[40, 65, 45, 80, 60, 90, 75].map((h, i) => (
                                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                                        <div style={{ width: "100%", height: `${h}%`, background: i === 5 ? "linear-gradient(180deg,var(--primary),var(--blue))" : "var(--surface2)", borderRadius: "4px 4px 0 0", transition: "all 0.5s" }}></div>
                                        <span style={{ fontSize: 10, color: "var(--text-muted)" }}>{["M", "T", "W", "T", "F", "S", "S"][i]}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
